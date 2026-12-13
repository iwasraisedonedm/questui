import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/reference-patterns/#' + id);
  return page.locator('#' + id + ' [data-pattern-frame]');
};
test('regional select and typed number generate both representations without overwriting raw input', async ({
  page,
}) => {
  const root = await render(page, 'nine-phone-input-formatting-value-demo');
  const input = root.getByLabel('Number formatting preview');
  await input.clear();
  await root.getByRole('combobox', { name: 'Calling code' }).selectOption('+1');
  await input.fill('2025550103');
  await expect(root.locator('[data-phone-national]')).toHaveText('202 555 0103');
  await expect(root.locator('[data-phone-international]')).toHaveText('+1 202 555 0103');
  await expect(input).toHaveValue('2025550103');
  await input.fill('+44 7700 900012');
  await input.blur();
  await expect(root.getByRole('combobox', { name: 'Calling code' })).toHaveValue('+44');
  await expect(input).toHaveValue('+44 7700 900012');
});
test('incomplete number checks only format and reports it inline on blur', async ({ page }) => {
  const root = await render(page, 'nine-phone-input-with-validation-demo');
  const input = root.getByLabel('Number format check');
  await input.fill('12');
  await input.blur();
  await expect(root.getByRole('status')).toHaveText('Enter a complete number that fits the selected region format.');
  expect(await input.evaluate((node) => node.validity.valid)).toBe(false);
});
test('single-choice toolbar uses keyboard radio navigation', async ({ page }) => {
  const root = await render(page, 'uiable-toggle-group-animated-toolbar');
  const select = root.getByRole('radio', { name: 'Select' });
  await expect(select).toBeChecked();
  await select.focus();
  await select.press('ArrowRight');
  await expect(root.getByRole('radio', { name: 'Draw box' })).toBeChecked();
  await expect(select).not.toBeChecked();
});
test('multiple toggle state cannot select an unavailable native choice', async ({ page }) => {
  const root = await render(page, 'uiable-toggle-group-disabled');
  await expect(root.getByRole('checkbox', { name: 'Archive' })).toBeDisabled();
  await root.getByRole('checkbox', { name: 'Local export' }).check();
  await expect(root.getByRole('checkbox', { name: 'Console' })).toBeChecked();
  await expect(root.getByRole('checkbox', { name: 'Local export' })).toBeChecked();
});
