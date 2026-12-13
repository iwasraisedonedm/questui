import { expect, test } from '@playwright/test';
test('gauge slider updates rendered geometry and readout with the keyboard', async ({ page }) => {
  await page.goto('/chart-gallery/gauge-interactive/');
  const chart = page.locator('[data-chart-gallery-preview]');
  const fill = chart.locator('[data-fill]');
  const geometry = await fill.getAttribute('d');
  await chart.getByRole('slider', { name: 'Set load' }).focus();
  await page.keyboard.press('End');
  await expect(chart.locator('[data-value]')).toHaveText('100%');
  await expect(fill).not.toHaveAttribute('d', geometry ?? '');
  await page.keyboard.press('Home');
  await expect(chart.locator('[data-value]')).toHaveText('0%');
});
test('sample timer advances and stops without external data', async ({ page }) => {
  await page.clock.install();
  await page.goto('/chart-gallery/gauge-live-load/');
  const chart = page.locator('[data-chart-gallery-preview]');
  await chart.getByRole('button', { name: 'Start live sample' }).click();
  await page.clock.runFor(750);
  await expect(chart.locator('[data-value]')).toHaveText('76%');
  await chart.getByRole('button', { name: 'Stop live sample' }).click();
  await page.clock.runFor(1550);
  await expect(chart.locator('[data-value]')).toHaveText('76%');
  await expect(chart.locator('[data-status]')).toHaveText('Live sample stopped.');
});
