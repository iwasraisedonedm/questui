import { expect, test } from '@playwright/test';
test('full reference inventory with distinct native and reused coverage', async ({ page, request }) => {
  const response = await request.get('/chart-gallery-coverage.json');
  expect(response.ok()).toBe(true);
  const coverage = await response.json();
  expect(coverage.chartTypes).toBe(44);
  expect(coverage.tooltipPatterns).toBe(1);
  expect(coverage.groups.filter((r) => r.kind === 'native')).toHaveLength(24);
  expect(new Set(coverage.groups.flatMap((r) => r.examples)).size).toBe(331);
  await page.goto('/catalog/chart-gallery/');
  const filter = page.getByRole('searchbox', { name: 'Filter chart types' });
  await filter.fill('violin');
  await expect(page.getByRole('link', { name: 'Open Violin Plot', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Box Plot', exact: true })).toBeHidden();
  await filter.fill('no-matching-type');
  await expect(page.getByText('No chart types match.')).toBeVisible();
});
test('live sample stepping updates the plot, readout and exact data together', async ({ page }) => {
  await page.goto('/chart-gallery/live-line/');
  const root = page.locator('[data-chart-gallery-preview]');
  const before = await root.locator('polyline').getAttribute('points');
  await root.getByRole('button', { name: 'Step sample' }).click();
  await expect(root.locator('polyline')).not.toHaveAttribute('points', before);
  await root.getByText('View exact data').click();
  await expect(root.locator('tbody tr').last().locator('th')).toHaveText('13');
  const latest = await root.locator('tbody tr').last().locator('td').textContent();
  await expect(root.locator('[data-readout]')).toHaveText('Latest / ' + latest + ' jobs');
  await root.getByRole('button', { name: 'Play stream' }).click();
  await expect(root.getByRole('button', { name: 'Pause stream' })).toBeVisible();
  await root.getByRole('button', { name: 'Pause stream' }).click();
  await expect(root.getByRole('button', { name: 'Play stream' })).toBeVisible();
});
test('the keyboard cursor and pointer callout use the same values', async ({ page }) => {
  await page.goto('/chart-gallery/tooltip/');
  const root = page.locator('[data-chart-gallery-preview]');
  const inspect = root.getByRole('slider', { name: 'Inspect point' });
  await inspect.press('End');
  await expect(inspect).toHaveAttribute('aria-valuetext', 'Sat / 76 jobs');
  await expect(root.locator('[data-readout]')).toHaveText('Sat / 76 jobs');
  await root.locator('[data-index="1"]').hover();
  await expect(inspect).toHaveValue('1');
  await expect(root.locator('[data-readout]')).toHaveText('Tue / 50 jobs');
});
test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('exact values remain accessible independent of color and scripting', async ({ page }) => {
    await page.goto('/chart-gallery/box-plot/');
    const root = page.locator('[data-chart-gallery-preview]');
    await root.getByText('View exact data').click();
    await expect(root.getByRole('table', { name: 'Box Plot exact data' })).toBeVisible();
    await expect(root.getByRole('columnheader', { name: 'Median' })).toBeVisible();
  });
});
