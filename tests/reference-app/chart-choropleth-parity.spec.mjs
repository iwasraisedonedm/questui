import { expect, test } from '@playwright/test';
test('choosing a district zooms around its coordinates and reset restores the original frame', async ({ page }) => {
  await page.goto('/chart-gallery/choropleth-click-to-zoom/');
  const p = page.locator('[data-chart-gallery-preview]');
  const map = p.locator('[data-map]');
  await p.getByLabel('Inspect region').selectOption({ label: 'Central Reach' });
  await expect(p.getByRole('status')).toHaveText('Central Reach: 85 points.');
  await expect(map).toHaveAttribute('viewBox', '77 68.5 160 97');
  await p.getByRole('button', { name: 'Reset map view' }).click();
  await expect(map).toHaveAttribute('viewBox', '0 0 360 218');
});
test('mouse camera and keyboard-accessible pan controls change the view without changing the data', async ({
  page,
}) => {
  await page.goto('/chart-gallery/choropleth-pointer-camera/');
  const p = page.locator('[data-chart-gallery-preview]');
  const map = p.locator('[data-map]');
  const right = p.getByRole('button', { name: 'Pan right' });
  await right.focus();
  await page.keyboard.press('Enter');
  await expect(map).toHaveAttribute('viewBox', '20 0 360 218');
  const rect = await map.boundingBox();
  if (!rect) throw Error('map unavailable');
  await page.mouse.move(rect.x + rect.width * 0.45, rect.y + rect.height * 0.4);
  await page.mouse.down();
  await page.mouse.move(rect.x + rect.width * 0.55, rect.y + rect.height * 0.45);
  await page.mouse.up();
  await expect(map).not.toHaveAttribute('viewBox', '20 0 360 218');
  await expect(p.locator('[data-region]')).toHaveCount(8);
});
