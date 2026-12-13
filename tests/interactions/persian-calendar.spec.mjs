import { expect, test } from '@playwright/test';

test('Solar Hijri month and keyboard navigation preserve the ISO civil day', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const sample = page.locator('#uiable-calendar-hijri');
  const grid = sample.getByRole('grid');
  const value = sample.getByLabel('Appointment date', { exact: true });
  const month = sample.locator('[data-persian-month]');
  const selected = sample.locator('button[data-iso="2025-06-12"]');
  await expect(grid).toBeVisible();
  await expect(sample.locator('[data-persian-grid]')).toHaveAttribute('dir', 'rtl');
  await expect(grid.getByRole('columnheader').first()).toHaveText('شنبه');
  await expect(month).toHaveText(/خرداد/);
  await expect(selected).toHaveText('۲۲');
  await selected.press('ArrowLeft');
  await expect(sample.locator('button[data-iso="2025-06-13"]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(value).toHaveValue('2025-06-13');
  await sample.locator('[data-persian-step="-1"]').press('Enter');
  await expect(month).toHaveText(/اردیبهشت/);
  await expect(value).toHaveValue('2025-06-13');
  await sample.locator('[data-persian-step="1"]').press('Enter');
  await expect(sample.locator('button[data-iso="2025-06-13"]').locator('..')).toHaveAttribute('aria-selected', 'true');
});
