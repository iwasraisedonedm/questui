import { expect, test } from '@playwright/test';

test('route map uses geographic coordinates for distinct regional locations', async ({ page }) => {
  await page.goto('/chart-gallery/route-map-region/');
  const root = page.locator('[data-chart-gallery-preview]');
  const plotted = root.locator('svg circle');
  await expect(plotted).toHaveCount(4);
  const xs = await plotted.evaluateAll((nodes) => nodes.map((n) => Number(n.getAttribute('cx'))));
  expect(xs).toEqual([...xs].sort((a, b) => a - b));
  await root.getByText('View exact data').click();
  await expect(root.getByRole('table')).toContainText('-122.42');
});

test('categorized bubbles use different geography symbols', async ({ page }) => {
  await page.goto('/chart-gallery/bubble-map-categories/');
  const root = page.locator('[data-chart-gallery-preview]');
  await expect(root.getByText('Circle: Americas · square: Europe · diamond: Asia.')).toBeVisible();
  const circles = root.locator('svg circle');
  await expect(circles).toHaveCount(2);
  const radii = await circles.evaluateAll((nodes) => nodes.map((n) => Number(n.getAttribute('r'))));
  expect(radii[0]).not.toEqual(radii[1]);
});

test('globe longitude selection changes visible points and sized radii', async ({ page }) => {
  await page.goto('/chart-gallery/globe-sized/');
  const root = page.locator('[data-chart-gallery-preview]');
  const status = root.getByRole('status');
  await expect(status).toContainText('London');
  const slide = root.getByRole('slider', { name: 'Center longitude' });
  await slide.focus();
  await page.keyboard.press('End');
  await expect(status).toContainText('Center longitude: 180°');
  await expect(status).toContainText('Tokyo');
  await expect(status).not.toContainText('London');
  const first = root.locator('[data-globe-node] circle').first();
  await expect(first).not.toHaveAttribute('r', '3');
});
