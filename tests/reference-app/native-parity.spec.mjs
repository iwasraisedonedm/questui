import { expect, test } from '@playwright/test';

test('WebTUI plugins are installable and the ASCII option retains labels', async ({ page }) => {
  await page.goto('/catalog/webtui/');
  const plugins = page.getByRole('region', { name: 'Native plugin equivalents' });
  await expect(plugins.getByRole('listitem')).toHaveCount(7);
  await plugins.getByRole('link', { name: 'Open Terminal Glyph Set' }).click();
  const sample = page.locator('[data-webtui-preview]');
  const option = sample.getByRole('checkbox', { name: 'ASCII-only marks' });
  await option.focus();
  await page.keyboard.press('Space');
  await expect(sample.getByRole('status')).toHaveText('ASCII marks displayed.');
  await expect(sample.getByText('Complete', { exact: true })).toBeVisible();
  await expect(sample.locator('code').first()).toHaveText('[+]');
});

test('TermCN focus example closes on Escape and restores the trigger', async ({ page }) => {
  await page.goto('/termcn/use-focus/');
  const button = page.getByRole('button', { name: 'Open inspector' });
  await button.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Release inspector' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Close inspector' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(button).toBeFocused();
});

test('Unicode inspector separates clusters from code points', async ({ page }) => {
  await page.goto('/termcn/use-unicode/');
  await page.getByRole('textbox', { name: 'Text to inspect' }).fill('e\u0301');
  await expect(page.locator('[data-termcn-preview]').getByRole('status')).toHaveText('1 graphemes · 2 code points.');
});

test('theme buttons show local selected state without changing site palette', async ({ page }) => {
  await page.goto('/elements/theme-switcher-multi-button/');
  const sample = page.locator('[data-elements-preview]');
  const pick = sample.getByRole('button', { name: 'Day' });
  const palette = page.locator('[data-site-palette]');
  const original = await palette.inputValue();
  await pick.focus();
  await page.keyboard.press('Space');
  await expect(pick).toHaveAttribute('aria-pressed', 'true');
  await expect(sample.locator('[data-sample]')).toHaveAttribute('data-tui-theme', 'tokyo-night-light');
  await expect(palette).toHaveValue(original);
});

test.use({ reducedMotion: 'reduce' });
test('motion preview respects reduced-motion and stays idle until requested', async ({ page }) => {
  await page.goto('/elements/helix-indicator/');
  const sample = page.locator('[data-elements-preview]');
  await expect(sample.getByRole('status')).toHaveText('Motion is idle.');
  await sample.getByRole('button', { name: 'Run one cycle' }).click();
  await expect(sample.getByRole('status')).toHaveText('Static signal shown; reduced motion respected.');
});
