import { expect, test } from '@playwright/test';

const frame = (page, id) => page.locator('[data-pattern-frame="' + id + '"]');

test('OTP feedback follows the one native field and stays static under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/reference-patterns/');
  const view = frame(page, 'uiable-input-otp-animated');
  const field = view.getByRole('textbox', { name: 'Sample verification code' });
  const status = view.locator('[data-otp-count]');
  await field.fill('012345');
  await expect(status).toHaveText('Code entered.');
  await expect(view.locator('[data-otp-announcement]')).toHaveText('Code entered.');
  await expect(view.locator('[data-entered]')).toHaveCount(6);
  await expect(view.locator('[data-entered]').first()).toHaveCSS('animation-name', 'none');
  await expect(field).toHaveValue('012345');
  await field.press('Backspace');
  await expect(status).toHaveText('Characters remaining: 1');
});

test('EmptyState preview completes its local example without a network request', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const view = frame(page, 'uiable-spinner-empty');
  const button = view.getByRole('button');
  await button.press('Enter');
  await expect(view.getByRole('status')).toHaveText('Local example complete.');
  await expect(button).toBeFocused();
  await expect(button).toHaveAccessibleName('Run example');
});
