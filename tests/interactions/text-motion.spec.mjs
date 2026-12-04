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

test('a typewriter heading keeps one stable accessible name during keyboard replay', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const frame = page.locator('[data-pattern-frame="uiable-typography-typewriter"]');
  const heading = frame.getByRole('heading', { name: 'Workspace ready for reconciliation.' });
  const replay = frame.getByRole('button', { name: 'Replay heading' });
  const motion = heading.locator('tui-text-motion');
  await replay.press('Enter');
  await expect(motion).toHaveAttribute('data-running', '');
  await expect(heading).toHaveAccessibleName('Workspace ready for reconciliation.');
  await expect(replay).toBeFocused();
  await expect(motion).not.toHaveAttribute('data-running', '', { timeout: 3000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await replay.press('Space');
  await expect(motion.locator('[data-motion-display]')).toBeHidden();
  await expect(heading).toBeVisible();
});

test('paired badge labels stay readable without decorative color cells', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto('/reference-patterns/');
  const frame = page.locator('[data-pattern-frame="uiable-badge-gradient"]');
  const badges = frame.locator('[data-badge-treatment="paired"]');
  await expect(badges).toHaveCount(5);
  const pair = badges.first().locator('.tui-badge-pair');
  await expect(pair).toHaveAttribute('aria-hidden', 'true');
  expect(await pair.locator('i').evaluateAll(cells => new Set(cells.map(el => getComputedStyle(el).backgroundColor)).size)).toBe(2);
  await page.emulateMedia({ forcedColors: 'active' });
  await expect(pair).toBeHidden();
  await expect(frame.getByText('Review queue', { exact: true })).toBeVisible();
});
