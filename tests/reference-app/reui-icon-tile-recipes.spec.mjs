import { expect, test } from '@playwright/test';
const path = process.env.REUI_TILE_TEST_URL ?? '/reference-variants/';
const frame = (p, n) => p.locator('[data-variant-frame="reui-icon-tile-' + n + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('standalone glyphs have names and use distinct canonical treatments', async ({ page }) => {
  await expect(frame(page, 4).getByRole('img', { name: 'Folder' })).toBeVisible();
  const f = frame(page, 7);
  for (const look of ['outline', 'raised', 'soft', 'solid', 'frame'])
    await expect(f.locator('[data-look="' + look + '"]')).toHaveCount(1);
  await expect(f.getByRole('img')).toHaveCount(5);
});
test('size treatments remain square and custom sizing is present', async ({ page }) => {
  const sizes = frame(page, 8);
  for (const size of ['xs', 'sm', 'md', 'lg', 'xl'])
    await expect(sizes.locator('[data-tile-size="' + size + '"]')).toBeVisible();
  const custom = frame(page, 10);
  const a = await custom.locator('[data-tile-size=custom-a]').boundingBox();
  const b = await custom.locator('[data-tile-size=custom-b]').boundingBox();
  expect(b.width).toBeGreaterThan(a.width);
  await expect(frame(page, 9).getByRole('img', { name: 'Globe' })).toHaveCSS('border-radius', '0px');
});
test('text surfaces do not repeat decorative names', async ({ page }) => {
  for (const [n, title] of [
    [13, 'Quarterly report'],
    [14, 'Unified dashboard'],
    [15, 'No files yet'],
  ]) {
    const f = frame(page, n);
    await expect(f.getByRole('heading', { name: title })).toBeVisible();
    await expect(f.getByRole('img')).toHaveCount(0);
  }
});
test('interactive settings tile is a real named link with a local destination', async ({ page }) => {
  const f = frame(page, 16),
    link = f.getByRole('link', { name: 'Open settings' });
  const href = await link.getAttribute('href');
  await link.press('Enter');
  expect(new URL(page.url()).hash).toBe(href);
  await expect(f.getByText('Sample settings destination')).toBeVisible();
});
test('visible status and semantic tones remain comprehensible and mobile-safe', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const f = frame(page, 17);
  await expect(f.getByText('Globe · Online')).toBeVisible();
  await expect(f.locator('.status-mark')).toHaveAttribute('aria-hidden', 'true');
  for (const n of [18, 19, 20]) {
    const r = frame(page, n);
    expect(await r.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    await expect(r.getByRole('img').first()).toBeVisible();
  }
});
test('text tiles and native link navigation are usable without scripts', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  try {
    const p = await ctx.newPage();
    await p.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    await expect(frame(p, 12).getByRole('img', { name: 'Initials AK' })).toBeVisible();
    const link = frame(p, 16).getByRole('link', { name: 'Open settings' });
    await link.press('Enter');
    await expect(frame(p, 16).getByText('Sample settings destination')).toBeVisible();
  } finally {
    await ctx.close();
  }
});
