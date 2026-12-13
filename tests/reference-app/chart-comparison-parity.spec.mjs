import { expect, test } from '@playwright/test';

const selector = '[data-chart-gallery-preview]';

test('beeswarm preserves tied values without overlapping observation marks', async ({ page }) => {
  await page.goto('/chart-gallery/beeswarm-default/');
  const widget = page.locator(selector);
  const marks = widget.locator('[data-observation]');
  await expect(marks).toHaveCount(12);
  const coordinates = await marks.evaluateAll((nodes) =>
    nodes.map((node) => [Number(node.getAttribute('cx')), Number(node.getAttribute('cy'))]),
  );
  expect(new Set(coordinates.map(([x]) => x)).size).toBeLessThan(coordinates.length);
  for (const [i, [x, y]] of coordinates.entries()) {
    for (const [xx, yy] of coordinates.slice(0, i)) expect(Math.hypot(x - xx, y - yy)).toBeGreaterThanOrEqual(9.98);
  }
  await page.goto('/chart-gallery/beeswarm-series/');
  await expect(page.locator(selector).locator('path[data-observation]')).toHaveCount(6);
});

test('vertical dumbbell retains pair direction and equal measurements', async ({ page }) => {
  await page.goto('/chart-gallery/dumbbell-vertical/');
  const widget = page.locator(selector);
  const pairs = await widget
    .locator('[data-pair]')
    .evaluateAll((nodes) => nodes.map((n) => ['x1', 'x2', 'y1', 'y2'].map((attr) => Number(n.getAttribute(attr)))));
  expect(pairs).toHaveLength(5);
  expect(pairs.every(([x1, x2]) => x1 === x2)).toBe(true);
  expect(pairs[0][2]).toBeGreaterThan(pairs[0][3]);
  expect(pairs[1][2]).toBeLessThan(pairs[1][3]);
  expect(pairs[4][2]).toBe(pairs[4][3]);
});

test('waterfall keeps running subtotals exact; keyboard can load and reset data', async ({ page }) => {
  await page.goto('/chart-gallery/waterfall-subtotals/');
  const widget = page.locator(selector);
  await widget.getByText('View exact data').click();
  const table = widget.getByRole('table');
  await expect(table.getByRole('row', { name: 'Net 0 25 1', exact: true })).toBeVisible();
  await expect(table.getByRole('row', { name: 'Refill 25 42 0', exact: true })).toBeVisible();
  await expect(table.getByRole('row', { name: 'Total 0 32 1', exact: true })).toBeVisible();
  await page.goto('/chart-gallery/waterfall-loading/');
  const load = widget.getByRole('button', { name: 'Load sample data' });
  await load.focus();
  await page.keyboard.press('Enter');
  await expect(widget.locator('[data-ledger-bar]')).toHaveCount(5);
  await expect(widget.locator('[data-ledger-bar]').first()).toBeVisible();
  await page.keyboard.press('Space');
  await expect(widget.locator('[data-ledger-bar]').first()).toBeHidden();
});
