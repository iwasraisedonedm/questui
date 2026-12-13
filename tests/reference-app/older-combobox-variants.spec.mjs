import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/reference-patterns/#' + id);
  return page.locator('#' + id + ' [data-pattern-frame]');
};
test('inline completion does not submit a stable value until accepted', async ({ page }) => {
  const root = await render(page, 'uiable-combobox-autocomplete');
  const box = root.getByRole('combobox', { name: 'Deployment environment' });
  await box.pressSequentially('prod');
  await expect(box).toHaveValue(/production/i);
  const stable = root.locator('[data-tui-combobox-value]');
  await expect(stable).toHaveValue('');
  await box.press('Enter');
  await expect(stable).toHaveValue('prod');
});
test('closing the popup preserves the original native selection', async ({ page }) => {
  const root = await render(page, 'uiable-combobox-popup');
  const trigger = root.getByRole('button', { name: /Widget template/ });
  await trigger.click();
  const box = root.getByRole('combobox', { name: 'Widget template' });
  await box.fill('Operations');
  await expect(root.getByRole('option', { name: 'Operations dashboard' })).toBeVisible();
  await box.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(root.locator('[data-tui-combobox-value]')).toHaveValue('stats');
});
test('search matches detail text and stores a stable office ID', async ({ page }) => {
  const root = await render(page, 'uiable-combobox-custom');
  await root.getByRole('combobox', { name: 'Destination office' }).fill('Chile');
  await expect(root.getByRole('option')).toHaveCount(1);
  await root.getByRole('option', { name: /Santiago/ }).click();
  await expect(root.locator('[data-tui-combobox-value]')).toHaveValue('cl');
});
test('clear removes the stable value and returns focus', async ({ page }) => {
  const root = await render(page, 'uiable-combobox-clear');
  await root.getByRole('button', { name: 'Clear archived tag' }).click();
  await expect(root.getByRole('combobox', { name: 'Archived tag' })).toBeFocused();
  await expect(root.locator('[data-tui-combobox-value]')).toHaveValue('');
});
