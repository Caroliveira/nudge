import { expect, test } from '@playwright/test';
import { collectConsoleErrors, expectAccessible } from './helpers';

const PLAY_STORE =
  'https://play.google.com/store/apps/details?id=com.lina_oliveira.nudge.twa&referrer=utm_source%3Dsite';

test.describe('home', () => {
  test('tries the deck and ends on the Play Store button', async ({ page }) => {
    const errors = collectConsoleErrors(page);
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Uma carta por vez, no ritmo da sua energia',
    );
    await page.getByRole('button', { name: /^Baixa, 3 cartas/ }).click();
    await expect(page.getByText('Regar as plantas')).toBeVisible();
    await page.getByRole('button', { name: 'Feito' }).click();
    await expect(page.getByText('Feitas hoje: 1')).toBeVisible();

    await expect(page.getByRole('link', { name: 'Baixar na Google Play' })).toHaveAttribute(
      'href',
      PLAY_STORE,
    );
    expect(errors).toEqual([]);
  });

  test('meets WCAG 2.2 AA', async ({ page }) => {
    await page.goto('/');
    await expectAccessible(page);
  });

  test('sends the text in the HTML, for search engines and AI assistants', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Uma carta por vez, no ritmo da sua energia',
    );
    await expect(page.getByRole('link', { name: 'Baixar na Google Play' })).toBeVisible();
    await context.close();
  });

  test('shows the notice to update when the old Android app opens it', async ({ page }) => {
    await page.goto('/?source=twa');
    await expect(page.getByRole('heading', { name: 'O Nudge tem uma versão nova' })).toBeVisible();
  });
});

test('a channel link carries the channel to the store button, also on a guide', async ({
  page,
}) => {
  await page.goto('/?ref=instagram');
  await expect(page.getByRole('link', { name: 'Baixar na Google Play' })).toHaveAttribute(
    'href',
    `${PLAY_STORE.replace('utm_source%3Dsite', 'utm_source%3Dinstagram')}`,
  );

  await page.goto('/app-de-tarefas-para-tdah');
  await expect(page.getByRole('link', { name: 'Baixar o Nudge na Google Play' })).toHaveAttribute(
    'href',
    `${PLAY_STORE.replace('utm_source%3Dsite', 'utm_source%3Dinstagram')}%26utm_campaign%3Dtdah`,
  );
});

test('a tap on the store button is counted once, by channel, and still opens the store', async ({
  page,
}) => {
  const errors = collectConsoleErrors(page);
  await page.route('https://play.google.com/**', (route) => route.fulfill({ body: 'store' }));
  await page.goto('/?ref=instagram');
  const taps: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/taps/')) taps.push(new URL(request.url()).pathname);
  });

  await page.getByRole('link', { name: 'Baixar na Google Play' }).click();
  await expect(page).toHaveURL(/^https:\/\/play\.google\.com\//);
  expect(taps).toEqual(['/taps/instagram.txt']);
  // The page is gone before the answer, so the file is checked on its own.
  expect((await page.request.get('/taps/instagram.txt')).status()).toBe(200);
  expect(errors).toEqual([]);
});

test('the store still opens when the count fails', async ({ page }) => {
  await page.route('https://play.google.com/**', (route) => route.fulfill({ body: 'store' }));
  await page.route('**/taps/**', (route) => route.abort());
  await page.goto('/');
  await page.getByRole('link', { name: 'Baixar na Google Play' }).click();
  await expect(page).toHaveURL(/^https:\/\/play\.google\.com\//);
});

test.describe('privacy', () => {
  test('opens from the footer, with the text in the HTML', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Política de Privacidade' }).click();
    await expect(page).toHaveURL(/\/privacy$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Política de Privacidade' }),
    ).toBeVisible();

    const response = await page.request.get('/privacy');
    expect(response.status()).toBe(200);
    expect(await response.text()).toContain('Seus dados ficam no seu aparelho');
  });

  test('meets WCAG 2.2 AA', async ({ page }) => {
    await page.goto('/privacy');
    await expectAccessible(page);
  });
});

const GUIDES = [
  {
    path: '/organizar-tarefas-de-casa',
    title: 'Como organizar as tarefas de casa sem cronograma de limpeza',
  },
  { path: '/app-de-tarefas-diarias-gratis', title: 'App de tarefas diárias grátis, sem cadastro' },
  { path: '/app-de-tarefas-para-tdah', title: 'App de tarefas para TDAH e dias de pouca energia' },
];

test.describe('guides', () => {
  test('open from the footer of the home page', async ({ page }) => {
    await page.goto('/');
    await page
      .getByRole('navigation', { name: 'Guias' })
      .getByRole('link', { name: 'Tarefas de casa' })
      .click();
    await expect(page).toHaveURL('/organizar-tarefas-de-casa');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(GUIDES[0].title);
  });

  for (const guide of GUIDES) {
    test(`${guide.path} sends its text and questions in the HTML`, async ({ browser }) => {
      const context = await browser.newContext({ javaScriptEnabled: false });
      const page = await context.newPage();
      const response = await page.goto(guide.path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(guide.title);
      await expect(page.getByRole('heading', { name: 'Perguntas frequentes' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Baixar o Nudge na Google Play' })).toBeVisible();
      expect(await page.locator('script[type="application/ld+json"]').textContent()).toContain(
        'FAQPage',
      );
      await context.close();
    });

    test(`${guide.path} meets WCAG 2.2 AA`, async ({ page }) => {
      await page.goto(guide.path);
      await expectAccessible(page);
    });
  }
});

test.describe('pages that do not exist', () => {
  test('answer 404 with a way back home', async ({ page }) => {
    const response = await page.goto('/nao-existe');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Página não encontrada' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');

    await page.getByRole('link', { name: 'Voltar ao início' }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('meet WCAG 2.2 AA', async ({ page }) => {
    await page.goto('/nao-existe');
    await expectAccessible(page);
  });
});

test('the hand-off page opens, and asks to come from the app', async ({ page }) => {
  const response = await page.goto('/migrar');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: 'Suas cartas da versão anterior' })).toBeVisible();
  await expect(page.getByText(/Abra esta página pelo app Nudge/)).toBeVisible();
});
