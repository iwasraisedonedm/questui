import { expect, test } from '@playwright/test';

test('selecting an observation exposes all four synchronized trend values', async ({ page }) => {
  await page.goto('/chart-gallery/sparkline-synced/');
  const specimen = page.locator('[data-chart-gallery-preview]');
  await specimen.getByLabel('Inspect sample').selectOption({ value: '2' });
  await expect(specimen.locator('[data-pointer][visibility="visible"]')).toHaveCount(4);
  await expect(specimen.locator('[data-readout]')).toHaveText(
    'Sample 3. Request time: 42 · Render time: 33 · Cache hits: 50 · Delivery rate: 61',
  );
});
test('signed spark bars straddle the zero axis', async ({ page }) => {
  await page.goto('/chart-gallery/sparkline-bar-negative/');
  const specimen = page.locator('[data-chart-gallery-preview]');
  const bars = specimen.locator('[data-bar]');
  await expect(bars).toHaveCount(12);
  const items = await bars.evaluateAll((els) => els.map((e) => [Number(e.getAttribute('y')), e.getAttribute('fill')]));
  expect(Math.max(...items.filter(([, fill]) => fill.includes('warning')).map(([y]) => y))).toBeGreaterThan(
    Math.min(...items.filter(([, fill]) => fill.includes('accent')).map(([y]) => y)),
  );
});
test('center percentage follows the keyboard-selected slice', async ({ page }) => {
  await page.goto('/chart-gallery/pie-center-share/');
  const specimen = page.locator('[data-chart-gallery-preview]');
  const next = specimen.getByRole('button', { name: 'Direct: 29%' });
  await next.focus();
  await page.keyboard.press('Enter');
  await expect(next).toHaveAttribute('aria-pressed', 'true');
  await expect(specimen.locator('[data-center-value]')).toHaveText('29%');
  await expect(specimen.locator('[data-center-label]')).toHaveText('Direct');
  await expect(specimen.locator('[data-reading]')).toHaveText('Direct: 29 sessions (29%)');
});
test('selected donut wedges grow and selection can be toggled off', async ({ page }) => {
  await page.goto('/chart-gallery/pie-donut-grow/');
  const specimen = page.locator('[data-chart-gallery-preview]');
  const first = specimen.getByRole('button', { name: 'Search: 41%' });
  await first.click();
  await expect(specimen.locator('[data-sector="0"]')).toHaveAttribute('transform', /scale\(1\.06\)/);
  await first.click();
  await expect(specimen.locator('[data-sector="0"]')).toHaveAttribute('transform', 'translate(0 0)');
});
