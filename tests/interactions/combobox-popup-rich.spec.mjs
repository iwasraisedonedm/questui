import { expect, test } from '@playwright/test';

test('popup holds the existing choice, commits by keyboard, and returns focus', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const sample = page.locator('#nine-combobox-input-inside-popup-demo');
  const trigger = sample.getByRole('button', { name: 'Destination country Canada' });
  await trigger.press('Enter');
  const field = sample.getByRole('combobox', { name: 'Destination country' });
  await expect(field).toBeFocused();
  await field.fill('Fin');
  await expect(sample.getByRole('option', { name: /Finland/ })).toBeVisible();
  await field.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await trigger.press('ArrowDown');
  await expect(field).toBeFocused();
  await field.fill('Fin');
  await field.press('ArrowDown');
  await field.press('Enter');
  await expect(sample.getByRole('button', { name: 'Destination country Finland' })).toBeFocused();
  await expect(sample.locator('[data-tui-combobox-value]')).toHaveValue('fi');
});

test('rich option search matches details without replacing stable value or label', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const countries = page.locator('#uiable-combobox-custom');
  const country = countries.getByRole('combobox');
  await country.fill('Oceania');
  await expect(countries.getByRole('option')).toHaveCount(1);
  await expect(countries.getByRole('option')).toContainText('New Zealand');
  await country.press('ArrowDown');
  await country.press('Enter');
  await expect(countries.locator('[data-tui-combobox-value]')).toHaveValue('nz');
  const users = page.locator('#uiable-combobox-user');
  await users.getByRole('combobox').fill('reviewer');
  const option = users.getByRole('option', { name: /Lee Chen/ });
  await expect(option.locator('[aria-hidden="true"].tui-avatar')).toBeVisible();
  await expect(option.locator('img')).toHaveJSProperty('complete', true);
  await option.click();
  await expect(users.getByRole('combobox')).toHaveValue('Lee Chen');
  await expect(users.locator('[data-tui-combobox-value]')).toHaveValue('lee');
});
