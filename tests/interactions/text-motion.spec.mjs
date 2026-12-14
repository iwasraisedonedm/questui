import { test, expect } from '@playwright/test';
test('text motion preserves final SSR text and supports replay', async ({ page }) => {
  await page.goto('/components/browse/interface/');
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
  await page.goto('/components/browse/interface/');
  const frame = page.locator('[data-component-preview="typewriter"]');
  await frame.getByRole('button', { name: 'Replay' }).click();
  await expect(frame.locator('[data-motion-display]')).toBeHidden();
});
test('reveal defaults to visible and does not require JavaScript', async ({ page }) => {
  await page.goto('/components/browse/interface/');
  const reveal = page.locator('[data-component-preview="reveal"] .tui-reveal');
  await expect(reveal).toHaveCSS('--tui-reveal-duration', '320ms');
  await expect(reveal).toHaveCSS('margin-block-start', '0px');
  await expect(reveal).toHaveAttribute('data-active', 'false');
  await expect(reveal).toBeVisible();
  await expect(reveal).toHaveCSS('animation-name', 'none');
});

test('typewriter text remains available during keyboard replay', async ({ page }) => {
  await page.goto('/components/browse/interface/');
  const frame = page.locator('[data-component-preview="typewriter"]');
  const readable = frame.locator('.tui-motion-readable');
  const replay = frame.getByRole('button', { name: 'Replay' });
  const motion = frame.locator('tui-text-motion');
  await expect(readable).toHaveText('SYSTEM READY');
  await replay.press('Enter');
  await expect(motion).toHaveAttribute('data-running', '');
  await expect(readable).toHaveText('SYSTEM READY');
  await expect(replay).toBeFocused();
  await expect(motion).not.toHaveAttribute('data-running', '', { timeout: 3000 });
});

test('paired badge labels stay readable without decorative color cells', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto('/components/browse/interface/');
  const frame = page.locator('[data-component-preview="badge"]');
  const badges = frame.locator('[data-badge-treatment="paired"]');
  await expect(badges).toHaveCount(4);
  const pair = badges.first().locator('.tui-badge-pair');
  await expect(pair).toHaveAttribute('aria-hidden', 'true');
  expect(
    await pair
      .locator('i')
      .evaluateAll((cells) => new Set(cells.map((el) => getComputedStyle(el).backgroundColor)).size),
  ).toBe(2);
  await page.emulateMedia({ forcedColors: 'active' });
  await expect(pair).toBeHidden();
  await expect(frame.getByText('Review queue', { exact: true })).toBeVisible();
});
