// Writes one HTML file per page into dist/, with the page's <head> (src/seo.ts) and its text already in
// the HTML, plus sitemap.xml. Runs after `vite build` and the server build of src/entry-server.tsx.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const ssrDir = new URL('../dist-ssr/', import.meta.url);
const { render, PAGES, renderSitemap, replaceHead } = await import(
  new URL('entry-server.js', ssrDir).href
);

const ROOT = '<div id="root"></div>';
const shell = readFileSync(new URL('index.html', dist), 'utf8');
if (!shell.includes(ROOT)) throw new Error(`dist/index.html has no ${ROOT}`);

for (const page of PAGES) {
  const body = page.prerender ? render(page.path) : '';
  const html = replaceHead(shell, page).replace(ROOT, `<div id="root">${body}</div>`);
  writeFileSync(new URL(page.file, dist), html);
  console.log(`prerender: ${page.path} → dist/${page.file}`);
}

writeFileSync(new URL('sitemap.xml', dist), renderSitemap());
rmSync(ssrDir, { recursive: true, force: true });
