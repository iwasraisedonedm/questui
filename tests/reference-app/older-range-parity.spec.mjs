import { expect, test } from '@playwright/test';
const frame = (page, id) => page.locator('#' + id + ' [data-pattern-frame]');
test('price presets update both submitted range edges', async ({ page }) => {
  const id = 'uiable-slider-price-range';
  await page.goto('/reference-patterns/#' + id);
  const p = frame(page, id);
  await p.getByRole('button', { name: 'Under $60' }).click();
  await expect(p.getByRole('slider', { name: 'Minimum price' })).toHaveValue('0');
  await expect(p.getByRole('slider', { name: 'Maximum price' })).toHaveValue('60');
});
test('slider companion syncs the native value and vertical orientation is semantic', async ({ page }) => {
  const id = 'uiable-slider-controlled';
  await page.goto('/reference-patterns/#' + id);
  const p = frame(page, id),
    number = p.getByRole('spinbutton', { name: 'Set interval numerically' });
  await number.fill('24');
  await number.press('Tab');
  await expect(p.getByRole('slider', { name: 'Retry interval' })).toHaveValue('24');
  await expect(frame(page, 'uiable-slider-vertical').getByRole('slider', { name: 'Left channel' })).toHaveAttribute(
    'aria-orientation',
    'vertical',
  );
});
