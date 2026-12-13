import { expect, test } from '@playwright/test';

test('search filters results while preserving independent native values and removable chips', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const sample = page.locator('#nine-combobox-multiple-demo');
  const field = sample.getByRole('combobox', { name: 'Build languages' });
  const native = sample.locator('select');
  await expect(native).toHaveValues(['ts', 'rs']);
  await field.fill('pyth');
  await expect(sample.getByRole('option')).toHaveCount(1);
  await field.press('ArrowDown');
  await expect(native).toHaveValues(['ts', 'rs']);
  await field.press('Enter');
  await expect(native).toHaveValues(['ts', 'py', 'rs']);
  await field.press('Escape');
  await expect(sample.getByRole('listbox')).toHaveCount(0);
  await sample.getByRole('button', { name: 'Remove Rust' }).press('Space');
  await expect(native).toHaveValues(['ts', 'py']);
});

test('checkbox marks are decorative and disabled options cannot be selected', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const sample = page.locator('#uiable-combobox-with-checkbox');
  const field = sample.getByRole('combobox', { name: 'Runtime checklist' });
  await field.focus();
  const list = sample.getByRole('listbox');
  await expect(list).toHaveAttribute('aria-multiselectable', 'true');
  await expect(list.getByRole('checkbox')).toHaveCount(0);
  await expect(list.getByRole('option', { name: 'Astro' })).toHaveAttribute('aria-selected', 'true');
  await expect(list.getByRole('option', { name: 'Legacy UI' })).toBeDisabled();
  await field.fill('legacy');
  await field.press('ArrowDown');
  await expect(field).not.toHaveAttribute('aria-activedescendant');
  await field.press('Enter');
  await expect(sample.locator('select')).toHaveValues(['astro', 'vue']);
});
