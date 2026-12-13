import { expect, test } from '@playwright/test';
test('funnel comparison scrubs distinct cohort counts at the same stage', async ({ page }) => {
  await page.goto('/chart-gallery/funnel-grouped/');
  const panel = page.locator('[data-chart-gallery-preview]');
  await panel.getByLabel('Inspect stage').selectOption({ value: '2' });
  await expect(panel.locator('[data-readout]')).toHaveText(
    'Baseline · Try sandbox: 2,830 (58.6% of previous) · Candidate · Try sandbox: 3,311 (62.3% of previous)',
  );
  await expect(panel.locator('[data-segment="2"][opacity="1"]')).toHaveCount(2);
  await expect(panel.locator('[data-segment="1"][opacity=".44"]')).toHaveCount(2);
});
test('vertical and horizontal funnels use different geometry with equal sample values', async ({ page }) => {
  await page.goto('/chart-gallery/funnel-default/');
  const panel = page.locator('[data-chart-gallery-preview]');
  const shape = await panel.locator('[data-segment="1"] path').getAttribute('d');
  await page.goto('/chart-gallery/funnel-vertical/');
  await expect(panel.locator('[data-segment="1"] path')).not.toHaveAttribute('d', shape ?? '');
  await panel.getByText('View exact stage totals').click();
  await expect(panel.getByRole('row', { name: '2. Read overview 4,830 67.1%' })).toBeVisible();
});
