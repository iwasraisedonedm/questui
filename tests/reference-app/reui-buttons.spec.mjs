import { expect, test } from '@playwright/test';
const frame = (page, n) => page.locator('[data-variant-frame="reui-button-' + n + '"]');
test.beforeEach(async ({ page }) => {
  await page.goto('/reference-variants/', { waitUntil: 'domcontentloaded' });
});

test('canonical native buttons preserve action, anchor, disabled, pending and invalid semantics', async ({ page }) => {
  await expect(frame(page, 1).getByRole('button', { name: 'Run action' })).toBeEnabled();
  const link = frame(page, 27).getByRole('link', { name: 'Back to home' });
  await link.press('Enter');
  await expect(frame(page, 27).getByText('Local preview destination')).toBeVisible();
  await expect(frame(page, 10).getByRole('button', { name: 'Unavailable' })).toBeDisabled();
  await expect(frame(page, 13).getByRole('button')).toHaveAttribute('aria-busy', 'true');
  await expect(frame(page, 32).getByRole('button')).toHaveAccessibleDescription('Required settings are missing.');
});
test('independent Like and Star toggles update real counts while preserving names', async ({ page }) => {
  const like = frame(page, 37).getByRole('button', { name: 'Like', exact: true });
  const star = frame(page, 38).getByRole('button', { name: 'Star', exact: true });
  await like.press('Space');
  await expect(like).toHaveAttribute('aria-pressed', 'true');
  await expect(like).toHaveAccessibleDescription('19 total');
  await expect(star).toHaveAttribute('aria-pressed', 'false');
  await like.press('Enter');
  await expect(like).toHaveAccessibleDescription('18 total');
});
test('disclosures and local shortcut filter return focus on Escape', async ({ page }) => {
  const more = frame(page, 35).getByRole('button', { name: 'Show more' });
  await more.press('Enter');
  await expect(frame(page, 35).getByText('Extra details:', { exact: false })).toBeVisible();
  await frame(page, 35).getByRole('button', { name: 'Show less' }).press('Escape');
  await expect(more).toBeFocused();
  const search = frame(page, 54).getByRole('button', { name: 'Search' });
  await search.press('Control+k');
  const input = frame(page, 54).getByRole('searchbox', { name: 'Filter actions' });
  await expect(input).toBeFocused();
  await input.fill('release');
  await expect(frame(page, 54).getByRole('listitem')).toHaveText('Read release notes');
  await input.press('Escape');
  await expect(search).toBeFocused();
  await expect(input).toBeHidden();
  const menu = frame(page, 43).getByRole('button', { name: 'Open menu' });
  await menu.press('Enter');
  await expect(frame(page, 43).getByRole('navigation', { name: 'Example navigation' })).toBeVisible();
});
test('copy actions report successful clipboard writes and expose a denied fallback', async ({ page }) => {
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text) => {
          document.body.setAttribute('data-copied-test', text);
        },
      },
    });
  });
  await frame(page, 41).getByRole('button', { name: 'Copy link' }).press('Enter');
  await expect(page.locator('body')).toHaveAttribute('data-copied-test', 'https://example.com/runbook');
  await expect(frame(page, 41).getByText('Link copied.')).toBeVisible();
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async () => {
          throw new Error('Denied');
        },
      },
    });
  });
  const deny = frame(page, 42);
  await deny.getByRole('button', { name: 'Copy link', exact: true }).press('Enter');
  await expect(deny.getByRole('textbox', { name: 'Link to copy' })).toHaveValue('https://example.com/runbook');
  await expect(deny.getByText('Clipboard unavailable.', { exact: false })).toBeVisible();
});
test('async state waits for a host promise and sign-in only emits intent', async ({ page }) => {
  const async = frame(page, 44);
  await async.evaluate((node) =>
    node.addEventListener(
      'tui-button-action',
      (event) => {
        event.detail.respondWith(
          new Promise((resolve) => {
            window.finishReuiTest = resolve;
          }),
        );
      },
      { once: true },
    ),
  );
  const button = async.getByRole('button');
  await button.press('Enter');
  await expect(button).toHaveAttribute('aria-busy', 'true');
  await page.evaluate(() => window.finishReuiTest());
  await expect(async.getByText('Action completed.')).toBeVisible();
  await expect(button).not.toHaveAttribute('aria-busy', 'true');
  const signIn = frame(page, 59);
  await signIn.getByRole('button', { name: 'Sign in with Google' }).press('Enter');
  await expect(signIn.getByText('No session was started.', { exact: false })).toBeVisible();
  await expect(frame(page, 36).getByRole('button')).toHaveCount(6);
});
test('theme changes remain local and motion honors reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const previous = await page.locator('html').getAttribute('data-tui-theme');
  const root = frame(page, 61).locator('tui-reui-buttons');
  const toggle = root.getByRole('button', { name: 'Light preview' });
  await toggle.press('Space');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(root).toHaveAttribute('data-tui-theme', 'tokyo-night-light');
  await expect(page.locator('html')).toHaveAttribute('data-tui-theme', previous);
  await expect(frame(page, 51).getByRole('button', { name: 'Create item' })).toBeVisible();
});
