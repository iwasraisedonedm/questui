import { expect, test } from '@playwright/test';
test('the paused stream stays fixed, resumes, and pauses again', async ({ page }) => {
  await page.clock.install();
  await page.goto('/chart-gallery/live-line-paused/');
  const p = page.locator('[data-chart-gallery-preview]');
  await page.clock.runFor(2000);
  await expect(p.locator('[data-current]')).toHaveText('71');
  await p.getByRole('button', { name: 'Resume stream' }).click();
  await page.clock.runFor(1000);
  await expect(p.locator('[data-current]')).toHaveText('78');
  await p.getByRole('button', { name: 'Pause stream' }).click();
  await page.clock.runFor(2000);
  await expect(p.locator('[data-current]')).toHaveText('78');
});
test('momentum is computed from the last three real observations', async ({ page }) => {
  await page.goto('/chart-gallery/live-line-momentum/');
  const p = page.locator('[data-chart-gallery-preview]');
  await expect(p.locator('[data-momentum]')).toHaveText('66.7');
  await p.getByRole('button', { name: 'Next sample' }).click();
  await expect(p.locator('[data-momentum]')).toHaveText('72.3');
  await expect(p.locator('[data-average]')).not.toHaveAttribute(
    'd',
    (await p.locator('[data-line]').getAttribute('d')) ?? '',
  );
});
test('loading does not expose samples before use, and keeps keyboard focus after reveal', async ({ page }) => {
  await page.goto('/chart-gallery/live-line-loading/');
  const p = page.locator('[data-chart-gallery-preview]');
  await expect(p.locator('[data-result]')).toBeHidden();
  await p.getByRole('button', { name: 'Load sample data' }).focus();
  await page.keyboard.press('Enter');
  await expect(p.locator('[data-result]')).toBeVisible();
  await expect(p.getByRole('button', { name: 'Start stream' })).toBeFocused();
});
