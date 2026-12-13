import { expect, test } from '@playwright/test';

test('area range inputs update the rendered interval and its visible label', async ({ page }) => {
  await page.goto('/chart-gallery/area-selection/');
  const root = page.locator('[data-chart-gallery-preview]');
  const interval = root.locator('[data-range]');
  const original = await interval.getAttribute('width');
  await root.getByLabel('Start day').selectOption('0');
  await root.getByLabel('End day').selectOption('5');
  await expect(root.getByRole('status')).toHaveText('Selected interval: Wed through Mon.');
  const changed = await interval.getAttribute('width');
  expect(Number(changed)).toBeGreaterThan(Number(original));
});

test('area forecast keeps observed and forecast segments visually distinct', async ({ page }) => {
  await page.goto('/chart-gallery/area-forecast/');
  const root = page.locator('[data-chart-gallery-preview]');
  await expect(root.locator('svg path[stroke-dasharray="5 3"]')).toHaveCount(1);
  await expect(root.getByText('Observed: solid · forecast: dashed')).toBeVisible();
  await root.getByText('View exact data').click();
  await expect(root.getByRole('table')).toContainText('72');
});

test('square bars use actual square units and identify the series', async ({ page }) => {
  await page.goto('/chart-gallery/bar-squares-legend/');
  const root = page.locator('[data-chart-gallery-preview]');
  const cubes = await root
    .locator('svg rect')
    .evaluateAll((nodes) => nodes.map((x) => [x.getAttribute('width'), x.getAttribute('height')]));
  expect(cubes.length).toBeGreaterThan(10);
  expect(cubes.every(([w, h]) => w === h)).toBeTruthy();
  await expect(root.getByText(/Each full square/)).toBeVisible();
});

test('a day selects at the same index in synchronized bar panels', async ({ page }) => {
  await page.goto('/chart-gallery/bar-synced/');
  const root = page.locator('[data-chart-gallery-preview]');
  await root.getByLabel('Inspect day').selectOption('2');
  await expect(root.locator('svg rect[data-day="2"][opacity="1"]')).toHaveCount(2);
  await expect(root.locator('svg rect[opacity="1"]')).toHaveCount(2);
  await expect(root.getByRole('status')).toHaveText('Both charts highlight Wed.');
});
