// Quick check of the live site after each deploy: `npm run smoke` (or `SMOKE_URL=http://127.0.0.1:4318 npm run smoke`).
// With --wait-for-build, it first waits (up to 6 min) for Cloudflare to serve the build in dist/, so the
// check is about this commit and not the previous one.
import { readFileSync } from 'node:fs';

const BASE = process.env.SMOKE_URL ?? 'https://nudge.linaoliveira.dev';
const WAIT_MS = 6 * 60_000;
const failures = [];

const check = (ok, what) => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`);
  if (!ok) failures.push(what);
};
const get = (path, init) => fetch(BASE + path, { redirect: 'manual', ...init });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

if (process.argv.includes('--wait-for-build')) {
  const script = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8').match(
    /\/assets\/index-[\w-]+\.js/,
  )?.[0];
  if (!script) throw new Error('dist/index.html has no built script: run npm run build first');
  const start = Date.now();
  while (!(await (await get('/', { cache: 'no-store' })).text()).includes(script)) {
    if (Date.now() - start > WAIT_MS) throw new Error(`${BASE} still does not serve ${script}`);
    await sleep(15_000);
  }
  console.log(`ok   ${BASE} serves this build (${script})`);
}

const home = await get('/');
const html = await home.text();
check(home.status === 200, '/ answers 200');
check(html.includes('Uma carta por vez, no ritmo da sua energia'), '/ has its text in the HTML');
check(html.includes('application/ld+json'), '/ has its structured data');
check(
  html.includes('play.google.com/store/apps/details?id=com.lina_oliveira.nudge.twa'),
  '/ links to the Play Store',
);

const headers = home.headers;
check(headers.get('strict-transport-security')?.includes('max-age=31536000'), 'HSTS header');
check(headers.get('content-security-policy')?.includes("default-src 'self'"), 'CSP header');
check(headers.get('x-content-type-options') === 'nosniff', 'nosniff header');

check((await get('/privacy')).status === 200, '/privacy answers 200');
check((await get('/organizar-tarefas-de-casa')).status === 200, '/organizar-tarefas-de-casa answers 200');
check((await get('/migrar')).status === 200, '/migrar answers 200');
check((await get('/sw.js')).status === 200, '/sw.js answers 200 (retires the old app)');
// HEAD, because only GET counts as a tap.
check(
  (await get('/taps/site.txt', { method: 'HEAD' })).status === 200,
  '/taps/site.txt answers 200 (counts taps on the store button)',
);
check((await get('/.well-known/assetlinks.json')).status === 200, 'assetlinks.json answers 200');
check((await get('/nao-existe')).status === 404, 'an unknown address answers 404');
check(
  (await (await get('/sitemap.xml')).text()).includes('https://nudge.linaoliveira.dev/privacy'),
  'sitemap.xml lists /privacy',
);

if (BASE.startsWith('https://')) {
  const plain = await fetch(BASE.replace('https://', 'http://'), { redirect: 'manual' });
  check(
    plain.status >= 301 &&
      plain.status <= 308 &&
      plain.headers.get('location')?.startsWith('https://'),
    'http:// sends to https://',
  );
}

if (failures.length) {
  console.error(`\nsmoke: ${failures.length} failed`);
  process.exit(1);
}
console.log('\nsmoke: all good');
