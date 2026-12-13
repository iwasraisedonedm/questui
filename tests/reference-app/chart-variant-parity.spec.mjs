import { expect, test } from '@playwright/test';

test('gallery links to real variant previews and leaves unmatched IDs unclaimed', async ({ page }) => {
  await page.goto('/catalog/chart-gallery/');
  await expect(page.getByText(/\d+ of 331 source examples have independent quesTUI implementations\./)).toBeVisible();
  const card = page
    .getByRole('listitem')
    .filter({ has: page.getByRole('heading', { name: 'Bump Chart', exact: true }) });
  await card.getByText('3 source examples', { exact: false }).click();
  await card.getByRole('link', { name: 'Bump Chart: Lowest Rank First', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Bump Chart: Lowest Rank First', exact: true, level: 1 }),
  ).toBeVisible();
  const ticks = await page
    .locator('[data-chart-gallery-preview] svg g text')
    .evaluateAll((nodes) => nodes.slice(0, 3).map((e) => Number(e.getAttribute('y'))));
  expect(ticks[0]).toBeGreaterThan(ticks[2]);
});

test('loading example exposes no chart values until loaded and resets', async ({ page }) => {
  await page.goto('/chart-gallery/slope-loading/');
  const root = page.locator('[data-chart-gallery-preview]');
  await expect(root.getByRole('status')).toHaveText('Loading chart data. No values are shown.');
  await expect(root.locator('[data-plot]')).toBeHidden();
  await root.getByRole('button', { name: 'Load sample data' }).press('Enter');
  await root.getByText('View exact data').click();
  await expect(root.getByRole('table')).toContainText('59');
  await root.getByRole('button', { name: 'Reset loading state' }).press('Enter');
  await expect(root.getByRole('table')).toBeHidden();
});

test('signed lollipops cross the zero baseline and expose negative values', async ({ page }) => {
  await page.goto('/chart-gallery/lollipop-change/');
  const root = page.locator('[data-chart-gallery-preview]');
  const marks = await root
    .locator('svg line')
    .evaluateAll((lines) => lines.map((line) => [Number(line.getAttribute('y1')), Number(line.getAttribute('y2'))]));
  expect(marks.some(([base, end]) => end > base)).toBeTruthy();
  expect(marks.some(([base, end]) => end < base)).toBeTruthy();
  await root.getByText('View exact data').click();
  await expect(root.getByRole('table')).toContainText('-12');
});

test('column-first waffle fills vertically before advancing to the next column', async ({ page }) => {
  await page.goto('/chart-gallery/waffle-columns/');
  const cell = page.locator('[data-chart-gallery-preview] svg rect');
  await expect(cell).toHaveCount(100);
  await expect(cell.nth(0)).toHaveAttribute('x', '3');
  await expect(cell.nth(1)).toHaveAttribute('x', '3');
  await expect(cell.nth(1)).toHaveAttribute('y', '15');
  await expect(cell.nth(10)).toHaveAttribute('x', '15');
});
