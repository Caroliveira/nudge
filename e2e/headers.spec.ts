import { expect, test } from '@playwright/test';

// public/_headers, as Cloudflare serves it.
test('every page has the security headers', async ({ request }) => {
  for (const path of ['/', '/privacy', '/nao-existe']) {
    const headers = (await request.get(path)).headers();
    expect(headers['strict-transport-security']).toContain('max-age=31536000');
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['content-security-policy']).toContain("default-src 'self'");
    expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
  }
});

test('built files are kept by the browser; pages are checked on every visit', async ({
  page,
  request,
}) => {
  await page.goto('/');
  const script = await page.locator('script[type="module"]').getAttribute('src');
  expect(script).toMatch(/^\/assets\//);

  expect((await request.get(script!)).headers()['cache-control']).toBe(
    'public, max-age=31536000, immutable',
  );
  expect((await request.get('/')).headers()['cache-control']).toContain('max-age=0');
});
