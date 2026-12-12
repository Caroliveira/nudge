import { describe, it, expect } from 'vitest';
import {
  HEAD_END,
  HEAD_START,
  HOME,
  MIGRATE,
  NOT_FOUND,
  PAGES,
  PRIVACY,
  renderHead,
  renderSitemap,
  replaceHead,
  structuredData,
  GUIDE_PAGES,
  guideStructuredData,
} from './seo';
import { GUIDES } from './guides';

describe('renderHead', () => {
  it('gives a search page its title, description, canonical and link preview', () => {
    const head = renderHead(PRIVACY);
    expect(head).toContain('<title>Política de Privacidade | Nudge</title>');
    expect(head).toContain(
      '<link rel="canonical" href="https://nudge.linaoliveira.dev/privacy" />',
    );
    expect(head).toContain(
      '<meta property="og:image" content="https://nudge.linaoliveira.dev/og-image.png" />',
    );
    expect(head).not.toContain('noindex');
    expect(head).not.toContain('application/ld+json');
  });

  it('keeps every description within what Google shows', () => {
    for (const page of PAGES.filter((p) => p.indexable)) {
      expect(page.description!.length).toBeGreaterThanOrEqual(50);
      expect(page.description!.length).toBeLessThanOrEqual(160);
    }
  });

  it('adds the structured data to the home page only', () => {
    expect(renderHead(HOME)).toContain('<script type="application/ld+json">');
  });

  it('keeps the pages that are not for search out of the index', () => {
    for (const page of [NOT_FOUND, MIGRATE]) {
      const head = renderHead(page);
      expect(head).toContain('<meta name="robots" content="noindex" />');
      expect(head).not.toContain('canonical');
    }
  });

  it('escapes quotes and tags in the texts', () => {
    const head = renderHead({ ...PRIVACY, title: 'A "B" <c>', description: 'x & y' });
    expect(head).toContain('<title>A &quot;B&quot; &lt;c&gt;</title>');
    expect(head).toContain('content="x &amp; y"');
  });
});

describe('structuredData', () => {
  it('describes the brand, the site and the free Android app', () => {
    const [{ '@graph': graph }] = structuredData() as [{ '@graph': Record<string, unknown>[] }];
    expect(graph.map((item) => item['@type'])).toEqual([
      'Organization',
      'WebSite',
      'MobileApplication',
    ]);
    expect(graph[2]).toMatchObject({
      operatingSystem: 'Android',
      offers: { price: '0', priceCurrency: 'BRL' },
    });
  });
});

describe('renderSitemap', () => {
  it('lists only the search pages', () => {
    const sitemap = renderSitemap();
    expect([...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map(([, loc]) => loc)).toEqual([
      'https://nudge.linaoliveira.dev/',
      'https://nudge.linaoliveira.dev/privacy',
      'https://nudge.linaoliveira.dev/organizar-tarefas-de-casa',
      'https://nudge.linaoliveira.dev/app-de-tarefas-diarias-gratis',
      'https://nudge.linaoliveira.dev/app-de-tarefas-para-tdah',
    ]);
    expect(sitemap).toContain('<lastmod>2026-12-10</lastmod>');
  });
});

describe('replaceHead', () => {
  const shell = `<head>\n  ${HEAD_START}\n  <title>old</title>\n  ${HEAD_END}\n</head>`;

  it('swaps what is between the markers and keeps them', () => {
    const html = replaceHead(replaceHead(shell, HOME), PRIVACY);
    expect(html).toContain('<title>Política de Privacidade | Nudge</title>');
    expect(html).not.toContain('<title>old</title>');
    expect(html).not.toContain(HOME.title);
  });

  it('fails loudly when index.html lost the markers', () => {
    expect(() => replaceHead('<head></head>', HOME)).toThrow('page-head markers');
  });
});

describe('guides', () => {
  it('gives each guide its own title, description, canonical and file', () => {
    expect(GUIDE_PAGES).toHaveLength(GUIDES.length);
    for (const page of GUIDE_PAGES) {
      const head = renderHead(page);
      expect(head).toMatch(/<title>[^<]+ \| Nudge<\/title>/);
      expect(head).toContain(
        `<link rel="canonical" href="https://nudge.linaoliveira.dev${page.path}" />`,
      );
      expect(page.file).toBe(`${page.path.slice(1)}.html`);
      expect(new Set(GUIDE_PAGES.map((p) => p.title)).size).toBe(GUIDE_PAGES.length);
    }
  });

  it('puts the questions and the breadcrumb of each guide in its structured data', () => {
    for (const page of GUIDE_PAGES) {
      const head = renderHead(page);
      expect(head).toContain('"@type":"FAQPage"');
      expect(head).toContain('"@type":"BreadcrumbList"');
      const [{ '@graph': graph }] = guideStructuredData(page.guide!) as [
        { '@graph': { mainEntity?: { name: string; acceptedAnswer: { text: string } }[] }[] },
      ];
      const questions = graph[0].mainEntity!;
      expect(questions.length).toBeGreaterThanOrEqual(3);
      for (const question of questions) {
        expect(question.name).toMatch(/\?$/);
        expect(question.acceptedAnswer.text.length).toBeGreaterThan(10);
      }
    }
  });

  it('keeps the brand data on the home page only', () => {
    for (const page of GUIDE_PAGES)
      expect(renderHead(page)).not.toContain('"@type":"Organization"');
  });
});
