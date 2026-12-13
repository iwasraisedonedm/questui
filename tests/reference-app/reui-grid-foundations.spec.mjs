import { expect, test } from '@playwright/test';
const path = process.env.REUI_GRID_TEST_URL ?? '/reference-variants/';
const frame = (page, n) => page.locator('[data-variant-frame="reui-data-grid-' + n + '"]');
const rows = (f) => f.locator('tbody tr:not([hidden])');
test.setTimeout(45_000);
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('keyboard pagination, sorting, and page-size changes operate on the complete dataset', async ({ page }) => {
  const f = frame(page, 1);
  await expect(rows(f)).toHaveCount(5);
  await f.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  await expect(rows(f).first()).toContainText('Taylor Moss');
  const sort = f.getByRole('button', { name: 'Sort by Balance', exact: true });
  await sort.press('Enter');
  await expect(sort.locator('..')).toHaveAttribute('aria-sort', 'ascending');
  await expect(rows(f).first()).toContainText('Riley Moon');
  await sort.press('Enter');
  await expect(rows(f).first()).toContainText('Jamie Owen');
  await f.getByLabel('Rows per page').selectOption('10');
  await expect(rows(f)).toHaveCount(10);
  await f.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  await expect(rows(f)).toHaveCount(2);
  await expect(f.getByRole('status')).toContainText('11–12 of 12 rows');
  await expect(f.getByRole('button', { name: 'Next', exact: true })).toHaveAttribute('aria-disabled', 'true');
});
test('visibility, ordering, resizing and pinning operate on the chosen columns', async ({ page }) => {
  const f = frame(page, 18);
  await f.getByText('Column controls', { exact: true }).press('Enter');
  await f.getByLabel('Email', { exact: true }).uncheck();
  await expect(f.getByRole('columnheader', { name: 'Sort by Email' })).toHaveCount(0);
  await f.getByLabel('Column to adjust').selectOption('2');
  await f.getByRole('button', { name: 'Move left' }).press('Enter');
  await expect(f.getByRole('columnheader').first()).toContainText('Location');
  const width = f.getByRole('slider', { name: 'Column width' });
  await width.press('End');
  await expect(f.locator('col[data-column="2"]')).toHaveAttribute('style', /320px/);
  await f.getByRole('button', { name: 'Pin column' }).press('Enter');
  await expect(f.locator('th[data-pinned]')).toHaveText(/Location/);
  await expect(f.locator('th[data-pinned]')).toHaveCSS('position', 'sticky');
  await f.getByRole('button', { name: 'Pin column' }).press('Enter');
  await expect(f.locator('th[data-pinned]')).toHaveCount(0);
});
test('the users frame adds a local draft row without an external action', async ({ page }) => {
  const f = frame(page, 19);
  await f.getByText('Add user', { exact: true }).press('Enter');
  await f.getByLabel('Name', { exact: true }).fill('Sample Operator');
  await f.getByRole('button', { name: 'Add sample user' }).press('Enter');
  await expect(rows(f).last()).toContainText('Sample Operator');
  await expect(f.getByRole('status').last()).toContainText('Added Sample Operator locally');
  await expect(frame(page, 1).getByText('Sample Operator', { exact: true })).toHaveCount(0);
});
test('loading is an explicit local toggle and sticky headers stay within the scroll region', async ({ page }) => {
  const load = frame(page, 21);
  const toggle = load.getByRole('button', { name: 'Loading preview' });
  await toggle.press('Enter');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(load.getByRole('table')).toHaveCount(0);
  await expect(load.getByText(/placeholders represent sample records/)).toBeVisible();
  await toggle.press('Enter');
  await expect(load.getByRole('table')).toBeVisible();
  const f = frame(page, 17);
  const viewport = f.locator('[data-table-view]');
  await viewport.evaluate((el) => {
    el.scrollTop = 100;
  });
  await expect.poll(() => viewport.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  await expect(f.getByRole('columnheader').first()).toHaveCSS('position', 'sticky');
});
test('native table footers report the unsliced dataset, and mobile scroll is local', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const total = frame(page, 24);
  await expect(total.locator('tfoot')).toContainText('$16,875.00');
  await total.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  await expect(total.locator('tfoot')).toContainText('$16,875.00');
  const stats = frame(page, 25);
  await expect(stats.locator('tfoot')).toContainText('Avg $1,406.25');
  await expect(stats.locator('tfoot')).toContainText('Active 7');
  const aggregate = frame(page, 26);
  await expect(aggregate.locator('tfoot')).toContainText('All 12 members');
  const view = aggregate.locator('[data-table-view]');
  expect(await view.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  expect(await aggregate.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
});
test('no-script fallback shows all table rows and no dead pagination controls', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await ctx.newPage();
    await page.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const f = frame(page, 1);
    await expect(rows(f)).toHaveCount(12);
    await expect(f.getByRole('table', { name: 'Account directory' })).toBeVisible();
    await expect(f.getByRole('button', { name: 'Next', exact: true })).toHaveCount(0);
  } finally {
    await ctx.close();
  }
});
