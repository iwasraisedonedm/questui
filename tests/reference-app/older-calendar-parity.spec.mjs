import { expect, test } from '@playwright/test';
const p = (page, id) => page.locator('#' + id + ' [data-pattern-frame]');
test('booked dates are actually unavailable in the picker', async ({ page }) => {
  const id = 'uiable-calendar-booked-dates';
  await page.goto('/reference-patterns/#' + id);
  const root = p(page, id);
  const booked = root.locator('[data-tui-date-days] button').filter({ hasText: /^12$/ });
  await expect(booked).toBeDisabled();
});
test('Persian Solar Hijri navigation uses Jalali months and preserves the Gregorian field value', async ({ page }) => {
  const id = 'uiable-calendar-hijri';
  await page.goto('/reference-patterns/#' + id);
  const root = p(page, id),
    grid = root.locator('[data-persian-grid]');
  const input = root.getByLabel('Review date (Gregorian value)'),
    month = grid.locator('[data-persian-month]');
  await expect(grid).toHaveAttribute('dir', 'rtl');
  await expect(grid).toHaveAttribute('lang', 'fa-IR');
  const initial = await month.getAttribute('data-persian-month');
  await expect(month).toHaveText(/[۰-۹]/);
  await grid.locator('[data-persian-step="1"]').click();
  await expect(month).not.toHaveAttribute('data-persian-month', initial ?? '');
  await expect(input).toHaveValue('2026-12-12');
  const day = grid.locator('button[data-iso]').first();
  const iso = await day.getAttribute('data-iso');
  await day.click();
  await expect(input).toHaveValue(iso ?? '');
  await grid.locator('[data-persian-step="-1"]').click();
  await expect(month).toHaveAttribute('data-persian-month', initial ?? '');
});
test('the datetime fixture reads both actual named native inputs', async ({ page }) => {
  const id = 'uiable-calendar-time';
  await page.goto('/reference-patterns/#' + id);
  const root = p(page, id);
  await root.getByLabel('Fixture time').fill('10:45');
  await root.getByRole('button', { name: 'Preview date and time' }).click();
  await expect(root.locator('[data-status]')).toHaveText('Local preview: 2026-12-12 at 10:45.');
});
test('adjacent-month enabled dates retain the intended full-opacity contrast', async ({ page }) => {
  const id = 'uiable-calendar-basic';
  await page.goto('/reference-patterns/#' + id);
  const day = p(page, id).locator('button[data-outside]:not(:disabled)').first();
  await expect(day).toBeEnabled();
  for (const theme of ['tokyo-night-light', 'tokyo-night-dark']) {
    await page.evaluate((theme) => {
      document.documentElement.dataset.tuiTheme = theme;
    }, theme);
    await expect(day).toHaveCSS('opacity', '1');
  }
});
