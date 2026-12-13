import { expect, test } from '@playwright/test';
const preview = (page) => page.locator('[data-chart-gallery-preview]');
test('window control reclips the glyphs and visible OHLC readings', async ({ page }) => {
  await page.goto('/chart-gallery/candlestick-range/');
  const w = preview(page);
  await expect(w.locator('[data-candle]')).toHaveCount(90);
  await w.getByRole('button', { name: '14 days' }).click();
  await expect(w.locator('[data-candle]')).toHaveCount(14);
  await expect(w.getByRole('button', { name: '14 days' })).toHaveAttribute('aria-pressed', 'true');
  await w.getByRole('slider', { name: 'Candle index' }).focus();
  await page.keyboard.press('Home');
  await expect(w.getByRole('status')).toContainText('Day 77:');
  await w.getByText('Exact prices').click();
  await expect(w.locator('tbody tr')).toHaveCount(14);
});
test('gradient chart crosshair reflects falling and rising readings', async ({ page }) => {
  await page.goto('/chart-gallery/candlestick-crosshair/');
  const w = preview(page),
    slider = w.getByRole('slider', { name: 'Candle index' });
  await slider.focus();
  await page.keyboard.press('Home');
  await expect(w.locator('[data-candle-crosshair]')).toHaveAttribute('stroke', 'var(--tui-danger)');
  await page.keyboard.press('ArrowRight');
  await expect(w.locator('[data-candle-crosshair]')).toHaveAttribute('stroke', 'var(--tui-success)');
});
