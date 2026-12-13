import { expect, test } from '@playwright/test';
const path = process.env.REUI_GRID_TEST_URL ?? '/reference-variants/';
const frame = (p, n) => p.locator('[data-variant-frame="reui-data-grid-' + n + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('both admin surfaces create, edit, remove, and restore local records', async ({ page }) => {
  for (const n of [22, 23]) {
    const f = frame(page, n);
    await f.getByRole('button', { name: 'Add user' }).press('Enter');
    await expect(f.getByLabel('Name', { exact: true })).toBeFocused();
    await f.getByLabel('Name', { exact: true }).fill('Test Member');
    await f.getByLabel('Location', { exact: true }).fill('Juneau');
    await f.getByLabel('Role', { exact: true }).fill('Analyst');
    await f.getByRole('button', { name: 'Save local user' }).press('Enter');
    await f.getByRole('button', { name: 'Edit Test Member' }).press('Enter');
    await f.getByLabel('Role', { exact: true }).fill('Planner');
    await f.getByRole('button', { name: 'Save local user' }).press('Enter');
    await expect(f.getByRole('row').filter({ hasText: 'Test Member' })).toContainText('Planner');
    await f.getByRole('checkbox', { name: 'Select Test Member' }).check();
    await f.getByRole('button', { name: 'Remove selected' }).press('Enter');
    await expect(f.getByText('Test Member', { exact: true })).toHaveCount(0);
    await f.getByRole('button', { name: 'Undo removal' }).press('Enter');
    await expect(f.getByText('Test Member', { exact: true })).toBeVisible();
  }
});
test('local stream caps mounted rows as the viewport moves and reports logical indexes', async ({ page }) => {
  const f = frame(page, 27);
  for (let i = 0; i < 4; i++) await f.getByRole('button', { name: 'Load more', exact: true }).press('Enter');
  await expect(f.getByRole('status')).toContainText('100 / 240');
  const view = f.locator('[data-viewport]');
  await view.evaluate((el) => {
    el.scrollTop = 1800;
  });
  await expect.poll(() => f.locator('[data-data-row]').first().getAttribute('aria-rowindex')).not.toBe('2');
  expect(await f.locator('[data-data-row]').count()).toBeLessThanOrEqual(24);
  await expect(f.getByRole('table')).toHaveAttribute('aria-rowcount', '241');
});
test('remote stream resets an outstanding load and supports retry and a true end', async ({ page }) => {
  const f = frame(page, 28),
    load = f.getByRole('button', { name: 'Load more' });
  await load.press('Enter');
  await expect(f.getByRole('status')).toContainText('Loading');
  await f.getByRole('button', { name: 'Reset stream' }).press('Enter');
  await expect(f.getByRole('status')).toContainText('20 / 200');
  await page.waitForTimeout(550);
  await expect(f.getByRole('status')).toContainText('20 / 200');
  await f.getByRole('button', { name: 'Fail next load' }).press('Enter');
  await load.press('Enter');
  await expect(f.getByRole('status')).toContainText('Sample load failed');
  await f.getByRole('button', { name: 'Retry', exact: true }).press('Enter');
  await expect(f.getByRole('status')).toContainText('40 / 200');
  for (let i = 3; i <= 10; i++) {
    await load.press('Enter');
    await expect(f.getByRole('status')).toContainText(i * 20 + ' / 200');
  }
  await expect(f.getByRole('button', { name: 'All rows loaded' })).toHaveAttribute('aria-disabled', 'true');
});
test('the metric window jumps using unpinned IDs after the pin changes', async ({ page }) => {
  const f = frame(page, 32),
    table = f.getByRole('table');
  await f.getByLabel('Pin a metric').selectOption('4');
  await f.getByLabel('Jump to metric').selectOption('36');
  await expect(f.getByRole('columnheader', { name: 'Metric 36', exact: true })).toBeVisible();
  await expect(f.getByRole('columnheader', { name: 'Metric 4', exact: true })).toHaveAttribute('data-pinned', 'metric');
  await expect(f.getByRole('columnheader', { name: 'Metric 36', exact: true })).toHaveAttribute('aria-colindex', '38');
  await expect(table).toHaveAttribute('aria-colcount', '39');
  await expect(f.getByRole('columnheader', { name: 'Total', exact: true })).toHaveAttribute('data-pinned', 'total');
  expect(await f.getByRole('columnheader').count()).toBeLessThanOrEqual(12);
  await f.getByLabel('Pin a metric').selectOption('');
  await expect(f.getByRole('columnheader', { name: 'Metric 36', exact: true })).toBeVisible();
});
test('locale changes chrome, statuses, headings and currency together', async ({ page }) => {
  const f = frame(page, 33),
    locale = f.getByLabel('Language / Sprache / 言語');
  await locale.selectOption('de-DE');
  await expect(f.getByRole('table', { name: 'Bestellungen' })).toBeVisible();
  await expect(f.getByRole('button', { name: 'Weiter' })).toBeVisible();
  await expect(f.getByRole('columnheader', { name: /Kunde/ })).toBeVisible();
  await expect(f.getByText('Aktiv', { exact: true }).first()).toBeVisible();
  await expect(f.getByText(/420,00/)).toBeVisible();
  await locale.selectOption('ja-JP');
  await expect(f.getByRole('table', { name: '注文' })).toBeVisible();
  await expect(f.getByLabel('レコードを検索')).toBeVisible();
});
test('server fixture uses the latest debounced query and response total for a single page', async ({ page }) => {
  const f = frame(page, 34);
  await expect(f.getByRole('status')).toContainText('487 records');
  await f.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  await expect(f.getByRole('status')).toContainText('Page 2');
  const input = f.getByRole('searchbox', { name: 'Search records' });
  await input.fill('nonexistent');
  await input.fill('Riley');
  await expect(f.getByRole('status')).toContainText('Page 1');
  await expect(f.getByRole('status')).not.toContainText('487 records');
  await expect(f.locator('tbody [data-row-id]')).toHaveCount(5);
  await expect(f.locator('tbody [data-row-id]').first()).toContainText('Riley');
  await f.getByRole('button', { name: /Balance/ }).press('Enter');
  await expect(f.getByRole('columnheader', { name: /Balance/ })).toHaveAttribute('aria-sort', 'ascending');
  await expect(f.getByRole('status')).toContainText('Page 1');
});
test('without scripts, server preview and bounded table indexes remain readable', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 820 } });
  try {
    const p = await ctx.newPage();
    await p.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const server = frame(p, 34);
    await expect(server.locator('tbody [data-row-id]')).toHaveCount(5);
    await expect(server.getByRole('button', { name: 'Next', exact: true })).toHaveCount(0);
    const matrix = frame(p, 32);
    await expect(matrix.getByRole('table')).toHaveAttribute('aria-colcount', '39');
    expect(await matrix.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  } finally {
    await ctx.close();
  }
});
