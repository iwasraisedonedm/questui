import { expect, test } from '@playwright/test';
const path = process.env.REUI_PAGE_TEST_URL ?? '/reference-variants/';
const frame = (p, n) => p.locator('[data-variant-frame="reui-pagination-' + n + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('numbered links update the records and browser back restores the prior page', async ({ page }) => {
  const f = frame(page, 1);
  await f.getByRole('link', { name: 'Page 2', exact: true }).press('Enter');
  await expect(f.locator('[data-page-nav] [aria-current=page]')).toHaveText('2');
  await expect(f.locator('[data-records]').getByText('Record 11', { exact: true })).toBeVisible();
  await f.getByRole('link', { name: 'Next page' }).press('Enter');
  await expect(f.locator('[data-info]')).toContainText('Page 3 of 10');
  await page.goBack();
  await expect(f.locator('[data-info]')).toContainText('Page 2 of 10');
});
test('go-to forms validate bounds and change the real sample page', async ({ page }) => {
  for (const n of [5, 14]) {
    const f = frame(page, n),
      field = f.getByRole('spinbutton', { name: 'Go to page' });
    await field.fill('99');
    await f.getByRole('button', { name: 'Go', exact: true }).press('Enter');
    await expect(f.locator('[data-info]')).toContainText('Page 1 of 10');
    await field.fill('8');
    await f.getByRole('button', { name: 'Go', exact: true }).press('Enter');
    await expect(f.locator('[data-records]').getByText('Record 71', { exact: true })).toBeVisible();
  }
});
test('size changes keep the visible record in range and update first/last links', async ({ page }) => {
  const f = frame(page, 12);
  await f.getByRole('link', { name: 'Last page' }).press('Enter');
  await expect(f.locator('[data-info]')).toContainText('91–96 of 96 records');
  await f.getByRole('combobox', { name: 'Rows per page', exact: true }).selectOption('20');
  await expect(f.locator('[data-info]')).toContainText('Page 5 of 5 · 81–96');
  await f.getByRole('link', { name: 'First page' }).press('Enter');
  await expect(f.locator('[data-info]')).toContainText('1–20 of 96 records');
});
test('page picker updates the record range and stops next at the end', async ({ page }) => {
  const f = frame(page, 13);
  await f.getByRole('combobox', { name: 'Page', exact: true }).selectOption('10');
  await expect(f.locator('[data-info]')).toContainText('91–96');
  await expect(f.locator('[data-direction=next]')).toHaveAttribute('aria-disabled', 'true');
  await expect(f.getByRole('link', { name: 'Next page' })).toHaveCount(0);
});
test('arrow and ellipsis variants render distinct useful controls on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 820 });
  const arrow = frame(page, 7);
  await expect(arrow.locator('[data-page-nav] a')).toHaveCount(1);
  const trailing = frame(page, 10);
  await expect(trailing.locator('[data-page-nav]')).toContainText('…');
  await expect(trailing.getByRole('link', { name: 'Page 10', exact: true })).toHaveCount(0);
  const wide = frame(page, 14);
  expect(await wide.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
});
test('canonical native links select the matching page without scripts', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 820 } });
  try {
    const p = await ctx.newPage();
    await p.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const f = frame(p, 1);
    await f.getByRole('link', { name: 'Page 2', exact: true }).press('Enter');
    await expect(f.locator('section:target [aria-current=page]')).toHaveText('2');
    await expect(f.locator('section:target').getByText('Record 11', { exact: true })).toBeVisible();
  } finally {
    await ctx.close();
  }
});
