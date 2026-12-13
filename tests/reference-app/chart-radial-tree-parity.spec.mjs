import { expect, test } from '@playwright/test';
test('radial bars use the actual two-hour sample positions and exact activity values', async ({ page }) => {
  await page.goto('/chart-gallery/radial-bar-clock/');
  const p = page.locator('[data-chart-gallery-preview]');
  await expect(p.locator('[data-clock-bar]')).toHaveCount(12);
  await p.getByText('View exact values').click();
  await expect(p.getByRole('listitem').filter({ hasText: '12:00: 81 requests' })).toBeVisible();
});
test('the hierarchy exposes a correctly projected path with real parent labels', async ({ page }) => {
  await page.goto('/chart-gallery/tree-radial/');
  const p = page.locator('[data-chart-gallery-preview]');
  await p.getByLabel('Inspect node').selectOption({ label: 'Publish' });
  await expect(p.getByRole('status')).toHaveText('Workspace › Delivery › Publish');
  await expect(p.locator('[data-node][opacity="1"]')).toHaveCount(3);
});
test('the loading tree contains no visible data until expressly loaded', async ({ page }) => {
  await page.goto('/chart-gallery/tree-loading/');
  const p = page.locator('[data-chart-gallery-preview]');
  await expect(p.getByLabel('Inspect node')).toBeHidden();
  await p.getByRole('button', { name: 'Load hierarchy' }).click();
  await expect(p.getByLabel('Inspect node')).toBeVisible();
  await expect(p.getByRole('status')).toContainText('Hierarchy loaded');
});
