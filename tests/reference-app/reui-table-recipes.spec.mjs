import { expect, test } from '@playwright/test';
const path = process.env.REUI_TABLE_TEST_URL ?? '/reference-variants/';
const recipe = (page, n) => page.locator('[data-variant-frame="reui-table-' + n + '"]');
test.beforeEach(async ({ page }) => await page.goto(path, { waitUntil: 'domcontentloaded' }));
test('uses native captions and scoped header cells', async ({ page }) => {
  const f = recipe(page, 1),
    table = f.getByRole('table', { name: 'Recent invoices' });
  await expect(table.getByRole('columnheader', { name: 'Amount' })).toHaveAttribute('scope', 'col');
  await expect(table.getByRole('rowheader', { name: 'Q-1041' })).toHaveAttribute('scope', 'row');
  const profile = recipe(page, 16).getByRole('table', { name: 'Employee profile' });
  await expect(profile.getByRole('rowheader', { name: 'Department' })).toBeVisible();
});
test('invoice totals use a table footer, not a data row', async ({ page }) => {
  const f = recipe(page, 2).getByRole('table', { name: 'Invoice summary' });
  await expect(f.locator('tfoot').getByRole('rowheader', { name: 'Total' })).toBeVisible();
  await expect(f.locator('tfoot').getByRole('cell', { name: '$582.00' })).toBeVisible();
});
test('amounts recalculate with quantity and clamp to the native limits', async ({ page }) => {
  const f = recipe(page, 5),
    qty = f.getByRole('spinbutton', { name: 'Signal notebook quantity' });
  const total = f.locator('[data-order-total]');
  await expect(total).toContainText('$76.00');
  await qty.fill('3');
  await expect(total).toContainText('$88.00');
  await qty.fill('100');
  await qty.press('Tab');
  await expect(qty).toHaveValue('99');
  await expect(total).toContainText('$1,240.00');
});
test('scroller accepts keyboard focus and wide records stay within the frame', async ({ page }) => {
  await page.setViewportSize({ width: 340, height: 700 });
  const f = recipe(page, 12);
  const scroller = f.getByRole('region', { name: /table scroller/ });
  await scroller.focus();
  await expect(scroller).toBeFocused();
  expect(await scroller.evaluate((el) => el.scrollWidth > el.clientWidth)).toBeTruthy();
  expect(await scroller.evaluate((el) => el.getBoundingClientRect().right)).toBeLessThanOrEqual(341);
});
test('native actions and file links show local details without script', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const product = recipe(page, 4);
    await product.locator('summary').first().press('Enter');
    await expect(product.getByText('Signal notebook: sample details only.')).toBeVisible();
    const files = recipe(page, 13);
    await files.getByRole('link', { name: 'Release-notes.pdf' }).press('Enter');
    await expect(files.getByText('Release-notes.pdf: sample record details.')).toBeVisible();
    const order = recipe(page, 5);
    await expect(order.getByRole('spinbutton')).toHaveCount(0);
    await expect(order.locator('[data-order-total]')).toContainText('$76.00');
  } finally {
    await context.close();
  }
});
test('access key specimens are explicitly not credentials', async ({ page }) => {
  const f = recipe(page, 12);
  await expect(f.getByRole('table', { name: /not valid credentials/ })).toBeVisible();
  await expect(f.getByText('EXAMPLE ·•• 1041')).toBeVisible();
});
