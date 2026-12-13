import { expect, test } from '@playwright/test';
const frame = (page, id) => page.locator('#' + id + ' [data-pattern-frame]');

test('UIAble theme switch applies a real but local palette and leaves the page theme untouched', async ({ page }) => {
  const id = 'uiable-switch-toggle-theme';
  await page.goto('/reference-patterns/#' + id);
  const root = frame(page, id);
  const initial = await page.locator('html').getAttribute('data-tui-theme');
  await root.getByRole('button', { name: 'Dark mode' }).click();
  await expect(root.locator('[data-tui-theme]')).toHaveAttribute('data-tui-theme', 'tokyo-night-dark');
  await expect(root.getByRole('switch')).toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-tui-theme', initial ?? '');
  await root.getByRole('switch').focus();
  await page.keyboard.press('Space');
  await expect(root.locator('[data-tui-theme]')).toHaveAttribute('data-tui-theme', 'tokyo-night-light');
});
test('UIAble radio arrows skip the unavailable option and 9ui disabled fields stay disabled', async ({ page }) => {
  const id = 'uiable-radio-group-disabled';
  await page.goto('/reference-patterns/#' + id);
  const radio = frame(page, id);
  await radio.getByRole('radio', { name: 'Preview' }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(radio.getByRole('radio', { name: 'Archive' })).toBeChecked();
  await expect(radio.getByRole('radio', { name: 'Release unavailable' })).toBeDisabled();
  await expect(frame(page, 'nine-radio-group-disabled-demo').getByRole('radio', { name: 'Preview' })).toBeDisabled();
});
