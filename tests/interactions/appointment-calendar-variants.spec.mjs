import { expect, test } from '@playwright/test';

test('a date remains a draft until confirmed and escape restores focus', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const sample = page.locator('#uiable-calendar-dialog');
  const value = sample.getByLabel('Consultation date', { exact: true });
  const opener = sample.getByRole('button', { name: /Choose on calendar/ });
  await opener.press('Enter');
  const modal = sample.getByRole('dialog', { name: 'Select consultation date' });
  await expect(modal).toBeVisible();
  await expect(modal.getByRole('radio', { name: /December 15/ })).toBeFocused();
  await modal.getByRole('radio', { name: /December 17/ }).check();
  await expect(value).toHaveValue('2026-12-15');
  await page.keyboard.press('Escape');
  await expect(modal).toBeHidden();
  await expect(opener).toBeFocused();
  await opener.press('Enter');
  await modal.getByRole('button', { name: 'Clear', exact: true }).press('Enter');
  await expect(modal.getByRole('button', { name: 'Confirm date' })).toBeDisabled();
  await modal.getByRole('radio', { name: /December 18/ }).check();
  await modal.getByRole('button', { name: 'Confirm date' }).press('Enter');
  await expect(modal).toBeHidden();
  await expect(value).toHaveValue('2026-12-18');
});

test('dated labels stay attached to their date across navigation', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const sample = page.locator('#uiable-calendar-custom-days');
  const decemberSix = sample.getByRole('button', { name: /December 6, 2026, 120 US dollars per day/ });
  await expect(decemberSix).toContainText('$120');
  await sample.getByLabel('Month', { exact: true }).selectOption('10');
  await expect(decemberSix).toHaveCount(0);
  await sample.getByLabel('Month', { exact: true }).selectOption('11');
  await expect(decemberSix).toBeVisible();
  await expect(sample.getByLabel('Start date', { exact: true })).toHaveValue('2026-12-08');
  await expect(sample.getByLabel('End date', { exact: true })).toHaveValue('2026-12-18');
});
