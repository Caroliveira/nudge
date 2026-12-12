/**
 * What search engines and AI assistants read in each page's <head>: title, description, link preview
 * and structured data. scripts/prerender.mjs writes it into each page's HTML, so it is there before any
 * JavaScript runs.
 */
import { t, tList } from './text';
import { APP_ROUTES, CONTACT_EMAIL, PLAY_STORE_URL } from './constants';
import { MIGRATION_PATH } from './utils/migration';
import { GUIDES, type Guide, type GuideQuestion } from './guides';

export const SITE_URL = 'https://nudge.linaoliveira.dev';

export const OG_IMAGE = { path: '/og-image.png', width: 1024, height: 500 } as const;

export interface PageMeta {
  path: string;
  /** The file the build writes, served at `path` (Cloudflare serves /privacy from privacy.html). */
  file: string;
  title: string;
  description?: string;
  /** Pages for people searching: listed in sitemap.xml. The others get `noindex`. */
  indexable: boolean;
  /** Written with the page's text in the HTML. Off for a page that only works in the browser. */
  prerender: boolean;
  /** For sitemap.xml: when the page's content last changed (YYYY-MM-DD). */
  updated?: string;
  /** Set on a guide: its FAQ and breadcrumb go into the structured data. */
  guide?: Guide;
}

export const HOME: PageMeta = {
  path: APP_ROUTES.HOME,
  file: 'index.html',
  title: t('seo.home.title'),
  description: t('seo.home.description'),
  indexable: true,
  prerender: true,
  updated: '2026-12-10',
};

export const PRIVACY: PageMeta = {
  path: APP_ROUTES.PRIVACY,
  file: 'privacy.html',
  title: t('seo.privacy.title'),
  description: t('seo.privacy.description'),
  indexable: true,
  prerender: true,
  updated: '2026-12-10',
};

/** Served by Cloudflare, with a 404 status, for any address that is not a page. */
export const NOT_FOUND: PageMeta = {
  path: '/404',
  file: '404.html',
  title: t('seo.notFound.title'),
  indexable: false,
  prerender: true,
};

/** The hand-off of the cards to the native app (testing only). Rendered in the browser. */
export const MIGRATE: PageMeta = {
  path: MIGRATION_PATH,
  file: 'migrar.html',
  title: t('seo.migrate.title'),
  indexable: false,
  prerender: false,
};

/** One page per guide, written as `<path>.html` (Cloudflare serves /x from x.html). */
export const GUIDE_PAGES: readonly PageMeta[] = GUIDES.map((guide) => ({
  path: guide.path,
  file: `${guide.path.slice(1)}.html`,
  title: t(`guides.${guide.id}.seoTitle`),
  description: t(`guides.${guide.id}.description`),
  indexable: true,
  prerender: true,
  updated: guide.updated,
  guide,
}));

export const PAGES: readonly PageMeta[] = [HOME, PRIVACY, ...GUIDE_PAGES, NOT_FOUND, MIGRATE];

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Organization and WebSite (the brand), and the app itself, for the home page. */
export function structuredData(): object[] {
  const organization = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Nudge',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/pwa-512x512.png`,
    email: CONTACT_EMAIL,
    sameAs: [PLAY_STORE_URL],
  };
  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Nudge',
    url: `${SITE_URL}/`,
    inLanguage: 'pt-BR',
    publisher: { '@id': organization['@id'] },
  };
  const app = {
    '@type': 'MobileApplication',
    name: 'Nudge',
    description: t('landing.subtitle'),
    operatingSystem: 'Android',
    applicationCategory: 'ProductivityApplication',
    inLanguage: 'pt-BR',
    installUrl: PLAY_STORE_URL,
    image: `${SITE_URL}${OG_IMAGE.path}`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
    publisher: { '@id': organization['@id'] },
  };
  return [{ '@context': 'https://schema.org', '@graph': [organization, website, app] }];
}

/** A guide's questions (FAQPage) and where it sits (BreadcrumbList), the types AI assistants and Google quote. */
export function guideStructuredData(guide: Guide): object[] {
  const faq = {
    '@type': 'FAQPage',
    inLanguage: 'pt-BR',
    mainEntity: tList<GuideQuestion[]>(`guides.${guide.id}.faq`).map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('guides.home'), item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: t(`guides.${guide.id}.title`), item: `${SITE_URL}${guide.path}` },
    ],
  };
  return [{ '@context': 'https://schema.org', '@graph': [faq, breadcrumb] }];
}

/** JSON inside <script>: `<` escaped so the text can never close the tag. */
const jsonLd = (data: object) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

/** The page-specific part of <head>. */
export function renderHead(page: PageMeta): string {
  const url = `${SITE_URL}${page.path}`;
  const title = escapeHtml(page.title);
  const lines = [`<title>${title}</title>`];

  if (page.description)
    lines.push(`<meta name="description" content="${escapeHtml(page.description)}" />`);
  if (!page.indexable) {
    lines.push('<meta name="robots" content="noindex" />');
    return lines.join('\n    ');
  }

  const description = escapeHtml(page.description ?? '');
  const image = `${SITE_URL}${OG_IMAGE.path}`;
  const imageAlt = escapeHtml(t('seo.imageAlt'));
  lines.push(
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="pt_BR" />',
    '<meta property="og:site_name" content="Nudge" />',
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${imageAlt}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  );
  if (page === HOME) lines.push(...structuredData().map(jsonLd));
  if (page.guide) lines.push(...guideStructuredData(page.guide).map(jsonLd));
  return lines.join('\n    ');
}

/** sitemap.xml with the pages people search for. */
export function renderSitemap(): string {
  const urls = PAGES.filter((page) => page.indexable).map(
    (page) =>
      `  <url>\n    <loc>${SITE_URL}${page.path}</loc>\n    <lastmod>${page.updated}</lastmod>\n  </url>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

/** Marks the page-specific part of <head> in index.html, so the build can swap it per page. */
export const HEAD_START = '<!--page-head-->';
export const HEAD_END = '<!--/page-head-->';

export function replaceHead(html: string, page: PageMeta): string {
  const start = html.indexOf(HEAD_START);
  const end = html.indexOf(HEAD_END);
  if (start === -1 || end === -1) throw new Error('index.html is missing the page-head markers');
  return `${html.slice(0, start + HEAD_START.length)}\n    ${renderHead(page)}\n    ${html.slice(end)}`;
}
