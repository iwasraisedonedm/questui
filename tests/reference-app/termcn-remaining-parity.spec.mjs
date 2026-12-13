import { expect, test } from '@playwright/test';
const sample = (page) => page.locator('[data-termcn-preview]');
test('confirm Escape restores focus and never applies the sample change', async ({ page }) => {
  await page.goto('/termcn/confirm-demo/');
  const p = sample(page),
    button = p.getByRole('button', { name: 'Review sample change' });
  await button.click();
  await expect(p.getByRole('button', { name: 'Cancel' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
  await expect(p.getByRole('status')).toHaveText('Sample change canceled.');
});
test('tables sort numerically and expose mixed header selection', async ({ page }) => {
  await page.goto('/termcn/table-sortable/');
  const p = sample(page);
  await p.getByRole('button', { name: 'Records' }).click();
  await expect(p.getByRole('row').nth(1)).toContainText('Index');
  await p.getByRole('button', { name: 'Records' }).click();
  await expect(p.getByRole('row').nth(1)).toContainText('Archive');
  await page.goto('/termcn/table-selectable/');
  await p.getByRole('checkbox', { name: 'Select Relay' }).check();
  expect(await p.getByRole('checkbox', { name: 'Select all rows' }).evaluate((e) => e.indeterminate)).toBe(true);
});
test('term sparklines and stacked bars use actual controls and normalization', async ({ page }) => {
  await page.goto('/termcn/dither-bar-chart-stacking/');
  const p = sample(page);
  const columns = await p
    .locator('figure')
    .last()
    .locator('[data-column]')
    .evaluateAll((ns) => ns.slice(6).map((e) => e.getAttribute('data-top')));
  expect(columns).toEqual(Array(6).fill('100'));
  await page.goto('/termcn/dither-line-chart-variants/');
  await p.getByRole('slider', { name: 'Highlighted sample' }).focus();
  await page.keyboard.press('Home');
  await expect(p.getByRole('status')).toHaveText('Sample 1: 25.');
  for (const dot of await p.locator('[data-active]').all()) await expect(dot).toHaveAttribute('cx', '25');
});
test('progress circles preserve semantic readings and spinner honors reduced motion', async ({ page }) => {
  await page.goto('/termcn/progress-circle-sizes/');
  const p = sample(page);
  await expect(p.getByRole('progressbar')).toHaveCount(3);
  await expect(p.getByRole('progressbar', { name: 'Large circle' })).toHaveAttribute('aria-valuenow', '65');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/termcn/spinner-styles/');
  await expect(p.locator('.sample-frame:visible')).toHaveCount(7);
});
test('source clipboard retains all three original lines', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/termcn/code-multiline/');
  const p = sample(page);
  await p.getByRole('button', { name: 'Copy capture' }).click();
  await expect(p.getByRole('status')).toHaveText('Capture copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'scope: recorded\nchannel: archive\nstate: read-only',
  );
});
