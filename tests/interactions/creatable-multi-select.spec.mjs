import { expect, test } from '@playwright/test';

test('create draft stays uncommitted until confirmed and Escape restores the search', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const sample = page.locator('#nine-combobox-creatable-demo');
  const search = sample.getByRole('combobox', { name: 'Issue labels' });
  const native = sample.locator('select');
  await search.fill('Audit only');
  await expect(sample.getByRole('option', { name: /Create.*Audit only/ })).toBeVisible();
  await search.press('Enter');
  const dialog = sample.getByRole('dialog', { name: 'Create a new label' });
  const entry = dialog.getByRole('textbox', { name: 'Label name' });
  await expect(entry).toBeFocused();
  await expect(entry).toHaveValue('Audit only');
  await expect(native).toHaveValues(['a11y']);
  await entry.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(search).toBeFocused();
  await expect(search).toHaveValue('Audit only');
  await search.press('ArrowDown');
  await search.press('Enter');
  await entry.fill('  Audit & review  ');
  await dialog.getByRole('button', { name: 'Add label' }).press('Enter');
  await expect(dialog).toHaveCount(0);
  await expect(native).toHaveValues(['a11y', 'new:Audit & review']);
  await expect(sample.getByRole('button', { name: 'Remove Audit & review' })).toBeVisible();
});

test('matching a current label uses its original ID without creating a duplicate', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const sample = page.locator('#nine-combobox-creatable-demo');
  const search = sample.getByRole('combobox', { name: 'Issue labels' });
  await search.fill('dOcUmEnTaTiOn');
  await search.press('Enter');
  await expect(sample.getByRole('dialog')).toHaveCount(0);
  await expect(sample.locator('select')).toHaveValues(['a11y', 'docs']);
  await expect(sample.locator('select option')).toHaveCount(6);
});
