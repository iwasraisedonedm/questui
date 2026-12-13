import { expect, test } from '@playwright/test';
const trimId = (cell) => cell.id;
test('avatar autocomplete has real grid navigation without moving input focus', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto('/reference-patterns/');
  const view = page.locator('[data-pattern-frame="nine-autocomplete-row-demo"]');
  const trigger = view.getByRole('button', { name: /Choose an avatar/ }),
    field = view.getByRole('combobox', { name: 'Search avatars' });
  const native = view.locator('select[name=avatar]'),
    grid = view.getByRole('grid', { name: 'Avatar choices' });
  await trigger.click();
  await expect(field).toBeFocused();
  await expect(field).toHaveAttribute('aria-haspopup', 'grid');
  const active = async (name) => {
    const cell = grid.getByRole('gridcell', { name, exact: true });
    await expect(field).toHaveAttribute('aria-activedescendant', await cell.evaluate(trimId));
    await expect(cell).toHaveAttribute('aria-selected', 'true');
    await expect(field).toBeFocused();
  };
  await field.press('ArrowDown');
  await active('Default user');
  await field.press('ArrowRight');
  await active('Person');
  await field.press('ArrowDown');
  await active('Grandmother');
  await expect(native).toHaveValue('');
  await field.fill('cat');
  await expect(grid.getByRole('gridcell')).toHaveCount(1);
  await expect(field).not.toHaveAttribute('aria-activedescendant', /.+/);
  await field.press('ArrowDown');
  await active('Cat');
  await field.press('Enter');
  await expect(native).toHaveValue('🐱');
  await expect(trigger).toContainText('Cat');
  await expect(trigger).toBeFocused();
  await expect(field).toBeHidden();
  await trigger.press('Enter');
  await expect(field).toHaveValue('');
  await field.fill('nothing here');
  await expect(field).toHaveAttribute('aria-expanded', 'false');
  await expect(view.getByText('No matching emoji.')).toBeVisible();
  await field.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(native).toHaveValue('🐱');
});
