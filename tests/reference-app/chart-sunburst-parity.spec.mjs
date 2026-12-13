import { expect, test } from '@playwright/test';
const w = (page) => page.locator('[data-chart-gallery-preview]');
test('four real hierarchy rings, zoom, and keyboard focus restoration', async ({ page }) => {
  await page.goto('/chart-gallery/sunburst-default/');
  const p = w(page);
  await expect(p.locator('[data-level="3"]').first()).toBeVisible();
  const branch = p.getByRole('button', { name: /Direct/ });
  await branch.focus();
  await page.keyboard.press('Enter');
  await expect(p.locator('[data-path]')).toHaveText('Revenue mix / Direct');
  await expect(p.locator('[data-level="3"]')).toHaveCount(0);
  await p.getByRole('button', { name: 'Back one level' }).click();
  await expect(p.getByRole('button', { name: /Direct/ })).toBeFocused();
});
test('custom hint exposes exact share and separate branch labels', async ({ page }) => {
  await page.goto('/chart-gallery/sunburst-custom-hint/');
  const p = w(page);
  await expect(p.locator('[data-labels] text')).toHaveCount(0);
  await p.getByRole('button', { name: /Social/ }).focus();
  await expect(p.getByRole('status')).toHaveText(/Social: \d+ units, .*% of Revenue mix/);
  await page.goto('/chart-gallery/sunburst-breadcrumb/');
  await expect(w(page).getByRole('navigation', { name: 'Sunburst levels' })).toContainText('Runtime');
  await w(page).getByRole('button', { name: 'Cloud spend', exact: true }).click();
  await expect(w(page).locator('[data-path]')).toHaveText('Cloud spend');
});
