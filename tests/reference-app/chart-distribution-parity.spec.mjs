import { expect, test } from '@playwright/test';

test('box plot gives exact quartiles and plots the tail observation separately', async ({ page }) => {
  await page.goto('/chart-gallery/box-plot-default/');
  const chart = page.locator('[data-chart-gallery-preview]');
  await expect(chart.locator('[data-box]')).toHaveCount(3);
  await expect(chart.locator('[data-outlier]')).toHaveCount(1);
  await chart.getByText('View exact data').click();
  await expect(chart.getByRole('row', { name: 'Index 20.5 24 27 11' })).toBeVisible();
});

test('paired cohorts render their own distributions and medians', async ({ page }) => {
  await page.goto('/chart-gallery/violin-grouped/');
  const chart = page.locator('[data-chart-gallery-preview]');
  await expect(chart.locator('[data-kernel]')).toHaveCount(6);
  await expect(chart.locator('[data-median]')).toHaveCount(6);
  await chart.getByText('View exact data').click();
  await expect(chart.getByRole('row', { name: '2. Index · B 22.5 26 28.8 10' })).toBeVisible();
});
