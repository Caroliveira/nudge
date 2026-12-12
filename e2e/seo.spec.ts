import { expect, test } from '@playwright/test';

// What Google and the AI assistants read, checked on the served files, so a change can't drop it unseen.
const SITE = 'https://nudge.linaoliveira.dev';
const SEARCH_PAGES = [
  { path: '/', title: 'Nudge: uma carta por vez, no ritmo da sua energia' },
  { path: '/privacy', title: 'Política de Privacidade | Nudge' },
  {
    path: '/organizar-tarefas-de-casa',
    title: 'Como organizar as tarefas de casa sem cronograma | Nudge',
  },
  {
    path: '/app-de-tarefas-diarias-gratis',
    title: 'App de tarefas diárias grátis e sem cadastro | Nudge',
  },
  {
    path: '/app-de-tarefas-para-tdah',
    title: 'App de tarefas para TDAH: uma tarefa por vez | Nudge',
  },
];

for (const { path, title } of SEARCH_PAGES) {
  test(`${path} has its title, description, canonical and link preview`, async ({ request }) => {
    const html = await (await request.get(path)).text();

    expect(html).toContain(`<title>${title}</title>`);
    expect(html).toMatch(/<meta name="description" content="[^"]{50,160}" \/>/);
    expect(html).toContain(`<link rel="canonical" href="${SITE}${path}" />`);
    expect(html).toContain(`<meta property="og:image" content="${SITE}/og-image.png" />`);
    expect(html).not.toContain('noindex');
  });
}

test('the home page describes the brand and the app in JSON-LD', async ({ request }) => {
  const html = await (await request.get('/')).text();
  const block = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1];
  const types = JSON.parse(block ?? '{}')['@graph'].map(
    (item: { '@type': string }) => item['@type'],
  );
  expect(types).toEqual(['Organization', 'WebSite', 'MobileApplication']);
});

test('the link preview image is served', async ({ request }) => {
  const response = await request.get('/og-image.png');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toBe('image/png');
});

test('sitemap.xml lists every search page, and robots.txt points to it', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const listed = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map(([, loc]) => loc);
  expect(listed).toEqual(SEARCH_PAGES.map(({ path }) => `${SITE}${path}`));

  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  expect(robots).not.toMatch(/Disallow: \/\s*$/m);
});
