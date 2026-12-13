import { expect, test } from '@playwright/test';

test('toast patterns announce local outcomes and keep caller actions reversible', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const plain = page.locator('#nine-toast-demo');
  const show = plain.getByRole('button', { name: 'Show toast notice' });
  await show.press('Enter');
  const notices = plain.getByRole('region', { name: 'Inline verification' });
  await expect(notices.getByText('A local build note was recorded.')).toBeVisible();
  await expect(show).toBeFocused();
  const action = page.locator('#nine-sonner-action-demo');
  const archive = action.getByRole('button', { name: 'Archive local fixture' });
  await archive.press('Enter');
  await expect(action.getByText('The original fixture is still recoverable.', { exact: true })).toBeVisible();
  await action.getByRole('button', { name: 'Undo local archive' }).press('Enter');
  await expect(action.locator('[data-result]')).toHaveText('Local fixture restored.');
  await expect(archive).toBeFocused();
});

test('a pending toast resolves from the caller promise and keeps failure readable', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const sample = page.locator('#nine-toast-promise-demo');
  const trigger = sample.getByRole('button', { name: 'Run local verification' });
  const stack = sample.locator('[data-toast-stack-items]');
  await trigger.press('Enter');
  await expect(stack.getByText('Checking fixture state…')).toBeVisible();
  await expect(trigger).toBeFocused();
  await expect(stack.getByText('Fixture verified.')).toBeVisible({ timeout: 2000 });
  await expect(stack.locator('tui-toast')).toHaveCount(1);
  const fail = sample.getByLabel('Simulate failed fixture');
  await fail.check();
  await expect(fail).toBeChecked();
  await trigger.press('Enter');
  await expect(stack.getByText('Local fixture did not pass.', { exact: true })).toBeVisible({ timeout: 5000 });
  await expect(trigger).toBeFocused();
});
