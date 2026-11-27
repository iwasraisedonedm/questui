import { expect, test } from '@playwright/test';

test('the local workspace timer can start, pause, reset, and finish', async ({ page }) => {
  await page.clock.install();
  await page.goto('/productivity-workbench/');
  const time = page.getByRole('timer', { name: 'Time remaining' });
  await page.getByRole('button', { name: 'Start timer' }).click();
  await page.clock.runFor(1100);
  await expect(time).toHaveText('00:59');
  await page.getByRole('button', { name: 'Pause timer' }).click();
  await page.clock.runFor(5000);
  await expect(time).toHaveText('00:59');
  await page.getByRole('button', { name: 'Reset timer' }).click();
  await expect(time).toHaveText('01:00');
  await page.getByRole('button', { name: 'Start timer' }).click();
  await page.clock.fastForward(61_000);
  await expect(time).toHaveText('00:00');
  await expect(page.getByText('Timer finished.')).toBeVisible();
});

test('board, calendar, agenda, launcher, inbox and search preserve visible fixture state', async ({ page }) => {
  await page.goto('/productivity-workbench/');
  await expect(page.getByText('Review queue', { exact: true })).toBeVisible();
  await expect(page.getByText('Build queue', { exact: true })).toBeVisible();
  await expect(page.getByText('Fixture review').first()).toBeVisible();
  await expect(page.getByText('Fixture review').last()).toBeVisible();
  await page.getByRole('button', { name: 'Open fixture launcher' }).click();
  await expect(page.getByRole('dialog').getByRole('link', { name: 'Session timer' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('link', { name: /^Timer$/ })).toHaveAttribute('href', '#fixture-timer');
  const search = page.getByRole('searchbox', { name: 'Filter fixture references' });
  await search.fill('Signal');
  await expect(page.getByRole('link', { name: 'Review signal fixtures' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Review terminal fixtures' })).toBeHidden();
  await search.fill('<unknown>');
  await expect(page.getByText('No matching fixture references.')).toBeVisible();
  await page.getByRole('button', { name: 'Mark all read' }).click();
  await expect(page.getByText('0 unread').first()).toBeVisible();
  await expect(page.getByText(/Recorded review queue/)).toBeVisible();
});
