import { expect, test } from '@playwright/test';
test('Sankey disambiguates each flow and updates proportional selection', async ({ page }) => {
  await page.goto('/chart-gallery/sankey-legend/');
  const p = page.locator('[data-chart-gallery-preview]');
  await p.getByLabel('Inspect flow').selectOption({ label: 'Format → Published' });
  await expect(p.getByRole('status')).toHaveText('Format → Published: 44 events.');
  await expect(p.locator('[data-flow][opacity="1"]')).toHaveCount(1);
  await expect(p.locator('[data-flow][opacity=".22"]')).toHaveCount(8);
});
test('tooltip guides are separately implemented and keyboard updates positions', async ({ page }) => {
  await page.goto('/chart-gallery/tooltip-horizontal-crosshair/');
  const p = page.locator('[data-chart-gallery-preview]');
  await expect(p.locator('[data-vguide]')).toHaveCount(0);
  const line = p.locator('[data-hguide]'),
    before = await line.getAttribute('y1');
  await p.getByLabel('Inspect day').selectOption({ label: 'Tue' });
  await expect(line).not.toHaveAttribute('y1', before ?? '');
  await expect(p.locator('[data-value]')).toHaveText('47');
});
test('pin prevents pointer changes and Escape releases the tooltip', async ({ page }) => {
  await page.goto('/chart-gallery/tooltip-pinned/');
  const p = page.locator('[data-chart-gallery-preview]');
  const pin = p.getByRole('button', { name: 'Pin tooltip' });
  await pin.click();
  await p.locator('[data-probe=""]').first().hover();
  await expect(pin).toHaveAttribute('aria-pressed', 'true');
  await expect(p.locator('[data-value]')).toHaveText('73');
  await pin.focus();
  await page.keyboard.press('Escape');
  await p.locator('[data-index="1"]').hover();
  await expect(pin).toHaveAttribute('aria-pressed', 'false');
  await expect(p.locator('[data-value]')).toHaveText('47');
});
