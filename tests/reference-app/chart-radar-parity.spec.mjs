import { expect, test } from '@playwright/test';
const w = (page) => page.locator('[data-chart-gallery-preview]');
test('controlled team selection and metric emphasis use actual sample scores', async ({ page }) => {
  await page.goto('/chart-gallery/radar-hover/');
  const root = w(page);
  const team = root.getByRole('button', { name: 'App platform' });
  await team.focus();
  await page.keyboard.press('Enter');
  await expect(team).toHaveAttribute('aria-pressed', 'true');
  await root.getByRole('combobox', { name: 'Metric' }).selectOption('2');
  await expect(root.getByRole('status')).toHaveText('App platform, Reach: 84 of 100.');
  await expect(root.locator('[data-axis="2"]')).toHaveAttribute('font-weight', '700');
});
test('structural profiles contain their actual variants, not copy labels', async ({ page }) => {
  const root = w(page);
  await page.goto('/chart-gallery/radar-triangle/');
  await expect(root.locator('[data-axis]')).toHaveCount(3);
  await page.goto('/chart-gallery/radar-levels/');
  await expect(root.locator('[data-ring]')).toHaveCount(3);
  await expect(root.locator('[data-spoke]')).toHaveCount(0);
  await page.goto('/chart-gallery/radar-fill-only/');
  await expect(root.locator('[data-profile]').first()).toHaveAttribute('stroke', 'none');
  await expect(root.locator('[data-axis]')).toHaveCount(6);
});
