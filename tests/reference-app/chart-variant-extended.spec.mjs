import { test, expect } from '@playwright/test';

test('normalized stream fills the same range in each period', async ({ page }) => {
  await page.goto('/chart-gallery/stream-expand/');
  const points = await page.locator('[data-chart-gallery-preview] svg polygon').evaluateAll((nodes) =>
    nodes.map((node) =>
      node
        .getAttribute('points')
        .split(' ')
        .map((pair) => pair.split(',').map(Number)),
    ),
  );
  expect(points[0].slice(5).every(([, y]) => Math.abs(y - 119) < 0.01)).toBeTruthy();
  expect(points[2].slice(0, 5).every(([, y]) => Math.abs(y - 19) < 0.01)).toBeTruthy();
});
test('marimekko column width is proportional to its market total', async ({ page }) => {
  await page.goto('/chart-gallery/marimekko-legend/');
  const sample = page.locator('[data-chart-gallery-preview]');
  const widths = await sample
    .locator('svg rect')
    .evaluateAll((nodes) => nodes.map((node) => Number(node.getAttribute('width'))));
  expect(widths[0] / widths[3]).toBeCloseTo(1.5);
  await expect(sample.getByRole('listitem').first()).toContainText('Core');
});
test('ECDF comparison paths end at 100% and use distinguishable strokes', async ({ page }) => {
  await page.goto('/chart-gallery/ecdf-compare/');
  const sample = page.locator('[data-chart-gallery-preview]');
  const paths = sample.locator('svg path[stroke-width="2"]');
  await expect(paths).toHaveCount(2);
  await expect(paths.nth(1)).toHaveAttribute('stroke-dasharray', '5 3');
  for (const path of await paths.all()) await expect(path).toHaveAttribute('d', /V20H322$/);
  await sample.getByText('View exact data').click();
  await expect(sample.getByRole('table')).toContainText('Release B');
});
