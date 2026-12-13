import { expect, test } from '@playwright/test';
test('weekday view excludes weekends and the native chooser publishes exact daily counts', async ({ page }) => {
  await page.goto('/chart-gallery/heatmap-weekdays/');
  const chart = page.locator('[data-chart-gallery-preview]');
  await expect(chart.locator('[data-cell]')).toHaveCount(60);
  const day = chart.getByLabel('Inspect day');
  const option = day.locator('option').nth(10);
  const label = (await option.textContent()) ?? '';
  await day.selectOption(await option.getAttribute('value'));
  await expect(chart.locator('[data-reading]')).toHaveText(label.replace(' · ', ': ') + ' events');
});
test('activity filter updates cell emphasis without removing any calendar days', async ({ page }) => {
  await page.goto('/chart-gallery/heatmap-active-scale/');
  const chart = page.locator('[data-chart-gallery-preview]');
  await chart.getByRole('radio', { name: 'Peak' }).check();
  await expect(chart.locator('[data-cell]')).toHaveCount(84);
  await expect(chart.locator('[data-cell][data-level="4"]').first()).toHaveAttribute('opacity', '1');
  await expect(chart.locator('[data-cell][data-level="0"]').first()).toHaveAttribute('opacity', '.24');
});
test('long view has a focusable scroll container without a page scrollbar', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto('/chart-gallery/heatmap-scroll/');
  const box = page.getByRole('region', { name: 'Scrollable calendar' });
  await box.focus();
  await expect(box).toBeFocused();
  expect(await box.evaluate((e) => e.scrollWidth > e.clientWidth)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
