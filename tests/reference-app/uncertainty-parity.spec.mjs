import { expect, test } from '@playwright/test';
const preview = (page) => page.locator('[data-chart-gallery-preview]');
test('forecast keeps six actuals apart and broadens both intervals', async ({ page }) => {
  await page.goto('/chart-gallery/uncertainty-forecast/');
  const w = preview(page);
  await expect(w.locator('[data-band]')).toHaveCount(2);
  await expect(w.locator('[data-forecast]')).toHaveAttribute('stroke-dasharray', '4 2');
  await w.getByText('Exact values').click();
  await expect(w.locator('tbody tr')).toHaveCount(12);
  const rows = await w
    .locator('[data-forecast-row]')
    .evaluateAll((ns) => ns.map((tr) => Array.from(tr.querySelectorAll('td'), (c) => Number(c.textContent))));
  expect(rows).toHaveLength(6);
  expect(rows.every((r) => r[3] < r[1] && r[1] < r[0] && r[0] < r[2] && r[2] < r[4])).toBe(true);
  expect(rows.at(-1)[4] - rows.at(-1)[3]).toBeGreaterThan(rows[0][4] - rows[0][3]);
});
test('loading requires a real action and can reset on the keyboard', async ({ page }) => {
  await page.goto('/chart-gallery/uncertainty-loading/');
  const w = preview(page);
  await expect(w.locator('[data-result]')).toBeHidden();
  await w.getByRole('button', { name: 'Load sample intervals' }).focus();
  await page.keyboard.press('Enter');
  await expect(w.getByRole('status')).toHaveText('Sample intervals loaded.');
  await expect(w.locator('[data-interval]').first()).toBeVisible();
  await page.keyboard.press('Space');
  await expect(w.locator('[data-result]')).toBeHidden();
});
