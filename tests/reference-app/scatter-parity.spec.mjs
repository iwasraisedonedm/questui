import { expect, test } from '@playwright/test';
const panel = (page) => page.locator('[data-chart-gallery-preview]');
test('dense canvas switches to 50,000 and scrubs the exact final point', async ({ page }) => {
  await page.goto('/chart-gallery/scatter-large-data/');
  const w = panel(page);
  await expect(w.getByRole('status')).toContainText('10,000 observations');
  await w.getByRole('combobox', { name: 'Observation count' }).selectOption('50000');
  await expect(w.getByRole('status')).toContainText('50,000 observations');
  const range = w.getByRole('slider', { name: 'Sample index' });
  await range.focus();
  await page.keyboard.press('End');
  await expect(w.getByRole('status')).toContainText('Sample 50000:');
  expect(
    await w.locator('canvas').evaluate((c) =>
      c
        .getContext('2d')
        .getImageData(0, 0, c.width, c.height)
        .data.some((v, i) => i % 4 === 3 && v > 0),
    ),
  ).toBe(true);
});
test('jitter spreads every monthly series and exposes real observations', async ({ page }) => {
  await page.goto('/chart-gallery/scatter-jitter/');
  const w = panel(page);
  await expect(w.locator('[data-period="1"]')).toHaveCount(7);
  const xs = await w.locator('[data-period="1"] circle').evaluateAll((ns) => ns.map((n) => n.getAttribute('cx')));
  expect(new Set(xs).size).toBe(7);
  await w.getByRole('slider', { name: 'Sample index' }).focus();
  await page.keyboard.press('End');
  await expect(w.getByRole('status')).toContainText('Month 6:');
});
