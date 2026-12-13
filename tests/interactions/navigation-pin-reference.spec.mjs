import { expect, test } from '@playwright/test';

const scope = (page, id) => page.locator('[data-pattern-frame="' + id + '"]');

test('site navigation disclosures use real links, one open panel and Escape', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/reference-patterns/');
  const nav = scope(page, 'nine-navigation-menu-demo');
  await nav.locator('summary').filter({ hasText: 'Start here' }).press('Enter');
  await expect(nav.locator('details[open]')).toHaveCount(1);
  const library = nav.locator('summary').filter({ hasText: 'Component library' });
  await library.press('Space');
  await expect(nav.locator('details[open]')).toHaveCount(1);
  const current = nav.getByRole('link', { name: /Reference patterns/ });
  await expect(current).toHaveAttribute('aria-current', 'page');
  await expect(nav.getByRole('menu')).toHaveCount(0);
  await current.press('Escape');
  await expect(library).toBeFocused();
  await expect(nav.locator('details[open]')).toHaveCount(0);
});

test('a linked icon stays focusable while its descriptive tooltip dismisses', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const view = scope(page, 'nine-tooltip-demo');
  const link = view.getByRole('link', { name: 'Open quesTUI on GitHub' });
  await link.focus();
  const tip = view.getByRole('tooltip');
  await expect(link).toHaveAccessibleDescription('Browse source files and issue reports.');
  await expect(tip).toBeVisible();
  await expect(tip.getByRole('link')).toHaveCount(0);
  await link.press('Escape');
  await expect(tip).toBeHidden();
  await expect(link).toBeFocused();
});

test('pinning reorders the real local list without changing the label', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const view = scope(page, 'nine-toggle-custom-control-demo');
  const button = view.getByRole('button', { name: 'Pin run brief' });
  await button.press('Space');
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  await expect(view.getByRole('listitem').first()).toContainText('Run brief');
  await expect(button).toBeFocused();
  await button.press('Enter');
  await expect(button).toHaveAttribute('aria-pressed', 'false');
  await expect(view.getByRole('listitem').first()).toContainText('Review schedule');
});

test('reaction buttons are independent and their mark remains with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/reference-patterns/');
  const view = scope(page, 'uiable-toggle-animated');
  const like = view.getByRole('button', { name: 'Like', exact: true });
  const upvote = view.getByRole('button', { name: 'Upvote', exact: true });
  await like.press('Space');
  await expect(like).toHaveAttribute('aria-pressed', 'true');
  await expect(upvote).toHaveAttribute('aria-pressed', 'false');
  await expect(view.locator('[data-reaction-count]')).toHaveText(['43', '128']);
  const mark = like.locator('.tui-button-press-rail');
  await expect(mark).toBeVisible();
  await expect(mark).toHaveCSS('animation-name', 'none');
  await upvote.press('Enter');
  await expect(view.locator('[data-reaction-count]')).toHaveText(['43', '129']);
});
