import { expect, test } from '@playwright/test';
const path = process.env.REUI_CHART_TEST_URL ?? '/reference-variants/';
const f = (page, n) => page.locator('[data-variant-frame="reui-chart-' + n + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('bar orientation, linear units, and real data table survive no script', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const bar = f(page, 1);
    await expect(bar.locator('.tui-bar-chart--vertical')).toBeVisible();
    await expect(bar.getByText(/Linear scale.*examples/)).toBeVisible();
    await bar.locator('summary').press('Enter');
    const table = bar.getByRole('table');
    await expect(table.getByRole('cell', { name: '85 examples' })).toBeVisible();
    await expect(f(page, 12).locator('.tui-bar-chart--horizontal')).toBeVisible();
  } finally {
    await context.close();
  }
});
test('multi-dataset and forecast charts carry separate named series', async ({ page }) => {
  const group = f(page, 2);
  await expect(group.locator('rect[data-series-bar="observed"]')).toHaveCount(7);
  await expect(group.locator('rect[data-series-bar="comparison"]')).toHaveCount(7);
  const forecast = f(page, 17);
  await forecast.locator('summary').press('Enter');
  const table = forecast.getByRole('table');
  await expect(table.getByRole('columnheader', { name: 'Observed' })).toBeVisible();
  await expect(table.getByRole('columnheader', { name: 'Forecast' })).toBeVisible();
  await expect(table.getByRole('row', { name: /Mon/ })).toContainText('—');
});
test('stacked area table and radial chart honestly expose original values', async ({ page }) => {
  const stacked = f(page, 14);
  await stacked.locator('summary').press('Enter');
  await expect(stacked.getByRole('columnheader', { name: 'Frontend contribution' })).toBeVisible();
  const radial = f(page, 25);
  await expect(radial.getByText('86 / 100', { exact: true })).toBeVisible();
  await expect(radial.locator('[data-radial-series]')).toHaveCount(5);
});
test('active donut updates both accessible data and the highlighted segment', async ({ page }) => {
  const donut = f(page, 22);
  await donut.getByRole('radio', { name: 'Reviews' }).check();
  await expect(donut.getByRole('status')).toHaveText('Reviews: 28%');
  await expect(donut.locator('circle[data-segment-active]')).toHaveCount(1);
});
test('monochrome bars honor reduced motion; radar and donut stats are visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const marks = f(page, 11).locator('.tui-bar-chart__track i').first();
  await expect(marks).toHaveCSS('animation-name', 'none');
  const stats = f(page, 20);
  await expect(stats.locator('dl')).toContainText('Largest group');
  await expect(f(page, 24).locator('[data-radar-comparison]')).toBeVisible();
});
