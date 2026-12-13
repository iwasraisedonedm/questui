import { expect, test } from '@playwright/test';

test('Textual tabs and toast are usable from the keyboard', async ({ page }) => {
  await page.goto('/textual/tabs/');
  const queue = page.getByRole('tab', { name: 'Queue' });
  await queue.focus();
  await queue.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Complete' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toContainText('14:36 UTC');

  await page.goto('/textual/toast/');
  const dismiss = page.getByRole('button', { name: 'Dismiss notification' });
  await dismiss.focus();
  await dismiss.press('Enter');
  const confirm = page.getByRole('button', { name: 'Confirm archive save' });
  await expect(confirm).toBeFocused();
  await confirm.press('Enter');
  await expect(page.getByText('Manifest saved', { exact: true })).toBeVisible();
});
