import { test, expect } from '@playwright/test';
test('text motion preserves final SSR text and supports replay', async ({ page }) => {
  await page.goto('/components/');
  const frame = page.locator('[data-component-preview="typewriter"]');
  await expect(frame.locator('.tui-motion-readable')).toHaveText('SYSTEM READY');
  await expect(frame.locator('[data-motion-display]')).toBeHidden();
  await frame.getByRole('button', { name: 'Replay' }).click();
  await expect(frame.locator('tui-text-motion')).toHaveAttribute('data-running', '');
  await expect(frame.locator('tui-text-motion')).not.toHaveAttribute('data-running', '', { timeout: 3000 });
  await expect(frame.locator('.tui-motion-readable')).toBeVisible();
});
test('reduced motion prevents animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/components/');
  const frame = page.locator('[data-component-preview="typewriter"]');
  await frame.getByRole('button', { name: 'Replay' }).click();
  await expect(frame.locator('[data-motion-display]')).toBeHidden();
});
test('reveal defaults to visible and does not require JavaScript', async ({ page }) => {
  await page.goto('/components/');
  const reveal = page.locator('[data-component-preview="reveal"] .tui-reveal');
  await expect(reveal).toHaveCSS('--tui-reveal-duration', '320ms');
  await expect(reveal).toHaveCSS('margin-block-start', '0px');
  await expect(reveal).toHaveAttribute('data-active', 'false');
  await expect(reveal).toBeVisible();
  await expect(reveal).toHaveCSS('animation-name', 'none');
});
