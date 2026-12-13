import { expect, test } from '@playwright/test';
const path = process.env.REUI_FRAME_TEST_URL ?? '/reference-variants/';
const frame = (p, n) => p.locator('[data-variant-frame="reui-frame-' + n + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('basic section exposes a heading, panel and semantic footer', async ({ page }) => {
  const f = frame(page, 1);
  await expect(f.getByRole('heading', { name: 'Section header' })).toBeVisible();
  await expect(f.getByRole('heading', { name: 'Panel heading' })).toBeVisible();
  await expect(f.locator('footer')).toHaveText('Section footer');
});
test('separated, stacked, and dense panels have distinct geometry', async ({ page }) => {
  const separated = frame(page, 2),
    stack = frame(page, 3),
    dense = frame(page, 4);
  expect(await separated.locator('.panels').evaluate((el) => parseFloat(getComputedStyle(el).gap))).toBeGreaterThan(0);
  await expect(stack.locator('.panels')).toHaveCSS('gap', '0px');
  expect(
    await dense
      .locator('.panel')
      .first()
      .evaluate((el) => parseFloat(getComputedStyle(el).paddingBlockStart)),
  ).toBeLessThan(
    await stack
      .locator('.panel')
      .first()
      .evaluate((el) => parseFloat(getComputedStyle(el).paddingBlockStart)),
  );
});
test('keyboard disclosure opens and closes its real native panel', async ({ page }) => {
  const f = frame(page, 5),
    summary = f.locator('summary');
  await expect(f.getByText(/Read the local run instructions/)).toBeVisible();
  await summary.press('Enter');
  await expect(f.getByText(/Read the local run instructions/)).toBeHidden();
  await expect(summary).toBeFocused();
  await summary.press('Space');
  await expect(f.getByText(/Read the local run instructions/)).toBeVisible();
});
test('spacing and edge emphasis vary without rounding the shell', async ({ page }) => {
  const compact = frame(page, 9).locator('.panel'),
    roomy = frame(page, 12).locator('.panel');
  expect(await compact.evaluate((el) => parseFloat(getComputedStyle(el).paddingBlockStart))).toBeLessThan(
    await roomy.evaluate((el) => parseFloat(getComputedStyle(el).paddingBlockStart)),
  );
  for (const n of [13, 14, 15, 16, 17])
    await expect(frame(page, n).locator('.panel')).toHaveCSS('border-radius', '0px');
});
test('content-only frames retain panel headings and mobile reflow', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 820 });
  for (const n of [18, 19]) {
    const f = frame(page, n);
    await expect(f.getByRole('heading', { name: 'Account snapshot' })).toBeVisible();
    await expect(f.getByRole('heading', { name: 'Team activity' })).toBeVisible();
    expect(await f.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  }
});
test('the native disclosure also works without script', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  try {
    const p = await ctx.newPage();
    await p.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const f = frame(p, 5);
    await f.locator('summary').press('Enter');
    await expect(f.locator('details')).not.toHaveAttribute('open');
  } finally {
    await ctx.close();
  }
});
