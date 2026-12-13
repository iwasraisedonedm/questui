import { expect, test } from '@playwright/test';
test('price and volume draw a separate right axis and actual paired source values', async ({ page }) => {
  await page.goto('/chart-gallery/composed-price-volume/');
  const p = page.locator('[data-chart-gallery-preview]');
  await expect(p.locator('[data-right-axis]')).toHaveCount(5);
  await expect(p.locator('[data-primary]')).toHaveCount(8);
  await p.getByText('View exact data').click();
  await expect(p.getByRole('row', { name: 'Jun 205 47' })).toBeVisible();
});
test('signed composition shows negative bars and their running balance', async ({ page }) => {
  await page.goto('/chart-gallery/composed-profit-loss/');
  const p = page.locator('[data-chart-gallery-preview]');
  await expect(p.locator('[data-zero]')).toHaveCount(1);
  await expect(p.locator('[data-primary="-9"]')).toHaveCount(1);
  await p.getByText('View exact data').click();
  await expect(p.getByRole('row', { name: 'Feb -9 3' })).toBeVisible();
});
