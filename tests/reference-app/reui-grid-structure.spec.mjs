import { expect, test } from '@playwright/test';
const url = process.env.REUI_GRID_TEST_URL ?? '/reference-variants/';
const frame = (p, n) => p.locator('[data-variant-frame="reui-data-grid-' + n + '"]');
const rows = (f) => f.locator('[data-record]:not([hidden])');
test.beforeEach(async ({ page }) => page.goto(url, { waitUntil: 'domcontentloaded' }));
test('profile details open and close independently with preserved keyboard focus', async ({ page }) => {
  const f = frame(page, 8),
    a = f.getByRole('button', { name: 'Expand Riley Moon' }),
    b = f.getByRole('button', { name: 'Expand Sam Sato' });
  await a.press('Enter');
  await b.press('Enter');
  await expect(f.locator('[data-detail]:not([hidden])')).toHaveCount(2);
  await f.getByRole('button', { name: 'Collapse Riley Moon' }).press('Enter');
  await expect(f.getByRole('button', { name: 'Expand Riley Moon' })).toBeFocused();
  await expect(f.locator('[data-detail]:not([hidden])')).toHaveCount(1);
});
test('nested order details are actual named tables with independent rows', async ({ page }) => {
  const f = frame(page, 9);
  await f.getByRole('button', { name: 'Expand Riley Moon' }).press('Enter');
  const detail = f.getByRole('table', { name: 'Items for Riley Moon', exact: true });
  await expect(detail.getByRole('columnheader', { name: 'Unit price' })).toBeVisible();
  await expect(detail.getByText('Desk notebook')).toBeVisible();
  await f.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  await expect(detail).toHaveCount(0);
});
test('column drag and keyboard moves change both header and cell order', async ({ page }) => {
  const keyboard = frame(page, 12),
    button = keyboard.getByRole('button', { name: 'Move Company left' });
  await button.press('Enter');
  await expect(keyboard.getByRole('columnheader').first()).toContainText('Company');
  await expect(rows(keyboard).first().locator('td').first()).toHaveText('Arc Relay');
  await expect(button).toBeFocused();
  const drag = frame(page, 13);
  await drag.locator('[data-drag="email"]').dragTo(drag.locator('th[data-key="name"]'));
  await expect(drag.getByRole('columnheader').first()).toContainText('Email');
  await expect(rows(drag).first().locator('td').first()).toHaveText('riley.moon@example.test');
});
test('row drag and keyboard reorder data and retain the selected control', async ({ page }) => {
  const f = frame(page, 14),
    button = f.getByRole('button', { name: 'Move Sam Sato up' });
  await button.press('Enter');
  await expect(rows(f).first()).toContainText('Sam Sato');
  await expect(button).toBeFocused();
  await f.locator('[data-drag="record-3"]').dragTo(rows(f).first().locator('[data-key="name"]'));
  await expect(rows(f).first()).toContainText('Drew Vega');
});
test('pins stay attached to stable row IDs across page and sort changes', async ({ page }) => {
  const f = frame(page, 29);
  await f.getByLabel('Pin Riley Moon').selectOption('top');
  await f.getByLabel('Pin Sam Sato').selectOption('bottom');
  await f.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  await expect(rows(f).first()).toContainText('Riley Moon');
  await expect(rows(f).last()).toContainText('Sam Sato');
  await f.getByRole('button', { name: 'Sort by Balance' }).press('Enter');
  await expect(rows(f).first()).toHaveAttribute('data-record', 'record-1');
  await expect(rows(f).last()).toHaveAttribute('data-record', 'record-2');
  await f.getByRole('button', { name: 'Clear pins' }).press('Enter');
  await expect(f.getByRole('status')).toContainText('0 pinned');
});
test('tree remembers child expansion and restores focus on ancestor collapse', async ({ page }) => {
  const f = frame(page, 30);
  await f.getByRole('button', { name: 'Expand Operations' }).press('Enter');
  await f.getByRole('button', { name: 'Expand Field team' }).press('Enter');
  await expect(rows(f).filter({ hasText: 'Riley Moon' })).toBeVisible();
  await f.getByRole('button', { name: 'Collapse Field team' }).focus();
  await f.getByRole('button', { name: 'Collapse Operations' }).evaluate((el) => el.click());
  await expect(f.getByRole('button', { name: 'Expand Operations' })).toBeFocused();
  await expect(rows(f).filter({ hasText: 'Riley Moon' })).toHaveCount(0);
  await f.getByRole('button', { name: 'Expand Operations' }).press('Enter');
  await expect(rows(f).filter({ hasText: 'Riley Moon' })).toBeVisible();
});
test('the nested structure reads and reflows without scripting', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 820 } });
  try {
    const p = await ctx.newPage();
    await p.goto(new URL(url, baseURL).href, { waitUntil: 'domcontentloaded' });
    const f = frame(p, 9);
    await expect(f.getByRole('table', { name: 'Items for Riley Moon', exact: true })).toBeVisible();
    await expect(f.getByRole('button', { name: 'Next', exact: true })).toHaveCount(0);
    expect(await f.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  } finally {
    await ctx.close();
  }
});
