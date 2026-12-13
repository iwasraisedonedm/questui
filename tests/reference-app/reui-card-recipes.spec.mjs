import { expect, test } from '@playwright/test';
const path = process.env.REUI_CARD_TEST_URL ?? '/reference-variants/';
const frame = (p, n) => p.locator('[data-variant-frame="reui-card-' + n + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('header and footer cards keep named content and actual links', async ({ page }) => {
  const f = frame(page, 4);
  await expect(f.getByRole('heading', { name: 'Header and footer' })).toBeVisible();
  const link = f.locator('footer').getByRole('link', { name: 'Open details' });
  await link.press('Enter');
  await expect(f.getByText('Sample destination: Header and footer')).toBeVisible();
});
test('the card actions disclosure works with keyboard and local destinations', async ({ page }) => {
  const f = frame(page, 6);
  await f.locator('summary').press('Enter');
  await f.getByRole('link', { name: 'View support details' }).press('Enter');
  await expect(f.getByText(/No request was sent/)).toBeVisible();
});
test('local media has an accessible name and keyboard preview changes visible scale', async ({ page }) => {
  const f = frame(page, 8),
    svg = f.getByRole('img', { name: 'Terminal illustration of a relay station' });
  await expect(svg).toBeVisible();
  await f.locator('figure').focus();
  await expect(svg).not.toHaveCSS('transform', 'none');
  const overlay = frame(page, 10);
  await expect(overlay.locator('figcaption')).toHaveText('FIELD REPORT · NEW');
});
test('local sign-in demonstration clears values and sends no form request', async ({ page }) => {
  const f = frame(page, 12),
    url = page.url();
  await f.getByLabel('Sample email').fill('person@example.test');
  await f.getByLabel('Sample access code').fill('sample-only');
  await f.getByRole('button', { name: 'Preview sign in' }).press('Enter');
  await expect(f.getByRole('status')).toContainText('Nothing was sent');
  await expect(f.getByLabel('Sample access code')).toHaveValue('');
  expect(page.url()).toBe(url);
});
test('usage, deployment and trend metrics have visible values', async ({ page }) => {
  const billing = frame(page, 13);
  await expect(billing.locator('meter')).toHaveAttribute('value', '90');
  await expect(frame(page, 14).getByText('Checks passed')).toBeVisible();
  await expect(frame(page, 15).locator('meter')).toHaveCount(7);
  await expect(frame(page, 15).getByText('29', { exact: true })).toBeVisible();
});
test('no-script cards keep navigation but not the simulated login form', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 820 } });
  try {
    const p = await ctx.newPage();
    await p.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    await expect(frame(p, 12).getByRole('button', { name: 'Preview sign in' })).toHaveCount(0);
    const f = frame(p, 18);
    await f.getByRole('link', { name: 'Read release notes' }).press('Enter');
    await expect(f.getByText(/Sample destination/)).toBeVisible();
    expect(await f.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  } finally {
    await ctx.close();
  }
});
