import { expect, test } from '@playwright/test';

test('Gantt distinguishes task duration from a checkpoint and zero-duration launch', async ({ page }) => {
  await page.goto('/chart-gallery/gantt-milestones/');
  const chart = page.locator('[data-chart-gallery-preview]');
  await expect(chart.locator('[data-task]')).toHaveCount(3);
  await expect(chart.locator('[data-checkpoint]')).toHaveCount(1);
  await expect(chart.locator('[data-milestone]')).toHaveCount(1);
  await chart.getByText('View exact data').click();
  await expect(chart.getByRole('row', { name: 'Launch 11 11' })).toBeVisible();
});

test('keyboard can toggle Gantt loading state', async ({ page }) => {
  for (const family of ['gantt']) {
    await page.goto('/chart-gallery/' + family + '-loading/');
    const chart = page.locator('[data-chart-gallery-preview]');
    const action = chart.getByRole('button', { name: 'Load sample data' });
    await action.focus();
    await expect(chart.getByText('View exact data')).toBeHidden();
    await page.keyboard.press('Enter');
    await expect(chart.getByRole('status')).toHaveText('Sample loaded. Exact data is available.');
    await expect(chart.getByText('View exact data')).toBeVisible();
    await expect(chart.getByRole('button', { name: 'Reset loading state' })).toBeFocused();
    await page.keyboard.press('Space');
    await expect(chart.getByText('View exact data')).toBeHidden();
  }
});
