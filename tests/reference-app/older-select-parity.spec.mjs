import { expect, test } from '@playwright/test';
const part = (page, id) => page.locator('#' + id + ' [data-pattern-frame]');
test('clearable select changes the named native value and restores focus', async ({ page }) => {
  const id = 'uiable-select-clearable';
  await page.goto('/reference-patterns/#' + id);
  const p = part(page, id),
    select = p.getByRole('combobox', { name: 'Release filter' });
  await expect(select).toHaveValue('queued');
  await p.getByRole('button', { name: 'Clear release filter' }).click();
  await expect(select).toHaveValue('');
  await expect(select).toBeFocused();
});
test('removing a selected tag unselects its real native option', async ({ page }) => {
  const id = 'uiable-select-multi';
  await page.goto('/reference-patterns/#' + id);
  const p = part(page, id),
    select = p.getByRole('listbox', { name: 'Include in release' });
  await expect(select).toHaveValues(['notes', 'manifest']);
  await p.getByRole('button', { name: /Remove Release notes/i }).click();
  await expect(select).toHaveValues(['manifest']);
});
