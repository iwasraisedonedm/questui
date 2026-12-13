import { expect, test } from '@playwright/test';
test('stopwatch records elapsed laps without behaving like a countdown', async ({ page }) => {
  await page.clock.install();
  await page.goto('/termcn/stopwatch-demo/');
  const panel = page.locator('[data-termcn-preview]');
  await panel.getByRole('button', { name: 'Start' }).click();
  await page.clock.runFor(2000);
  await expect(panel.getByRole('timer', { name: 'Elapsed time' })).toHaveText('00:02');
  await panel.getByRole('button', { name: 'Record lap' }).click();
  await expect(panel.getByRole('list', { name: 'Recorded laps' })).toHaveText('Lap 1: 00:02');
  await panel.getByRole('button', { name: 'Pause' }).click();
  await page.clock.runFor(3500);
  await expect(panel.getByRole('timer', { name: 'Elapsed time' })).toHaveText('00:02');
});
test('countdown reaches zero and reset restores the configured duration', async ({ page }) => {
  await page.clock.install();
  await page.goto('/termcn/timer-demo/');
  const panel = page.locator('[data-termcn-preview]');
  await panel.getByRole('button', { name: 'Start' }).click();
  await page.clock.fastForward(45000);
  await expect(panel.getByRole('timer', { name: 'Remaining time' })).toHaveText('00:00');
  await expect(panel.getByRole('status')).toHaveText('Time is up.');
  await panel.getByRole('button', { name: 'Reset' }).click();
  await expect(panel.getByRole('timer', { name: 'Remaining time' })).toHaveText('00:45');
});
test('dither chart aliases expose distinct geometries and runnable line scrubbing', async ({ page }) => {
  await page.goto('/termcn/dither-bar-chart-demo/');
  await expect(page.locator('[data-termcn-preview] rect[data-column]')).toHaveCount(6);
  await page.goto('/termcn/dither-pie-chart-demo/');
  await expect(page.locator('[data-termcn-preview] path[data-sector]')).toHaveCount(4);
  await page.goto('/termcn/dither-line-chart-demo/');
  const panel = page.locator('[data-termcn-preview]');
  await panel.getByRole('slider', { name: 'Highlighted sample' }).focus();
  await page.keyboard.press('Home');
  await expect(panel.getByRole('status')).toHaveText('Sample 1: 25.');
});
