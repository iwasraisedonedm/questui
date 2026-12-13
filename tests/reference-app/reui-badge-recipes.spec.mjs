import { expect, test } from '@playwright/test';
const path = process.env.REUI_BADGE_TEST_URL ?? '/reference-variants/';
const frame = (p, n) => p.locator('[data-variant-frame="reui-badge-' + n + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('each treatment uses the canonical semantic tone and preserves text', async ({ page }) => {
  for (const [n, tone, treatment] of [
    [1, 'primary', 'solid'],
    [3, 'danger', 'solid'],
    [8, 'primary', 'outline'],
    [11, 'success', 'outline'],
    [16, 'info', 'light'],
  ]) {
    const badge = frame(page, n).locator('[data-badge-treatment]');
    await expect(badge).toHaveAttribute('data-badge-signal', tone);
    await expect(badge).toHaveAttribute('data-badge-treatment', treatment);
    await expect(badge).toHaveText('Badge');
  }
});
test('size and counter matrices remain square and distinct', async ({ page }) => {
  const sizes = frame(page, 18).locator('[data-badge-size]');
  await expect(sizes).toHaveCount(3);
  await expect(sizes.first()).toHaveAttribute('data-badge-size', 'xs');
  await expect(sizes.last()).toHaveAttribute('data-badge-size', 'lg');
  const counters = frame(page, 19).locator('.counter');
  await expect(counters).toHaveCount(3);
  await expect(counters.first()).toHaveCSS('border-radius', '0px');
});
test('keyboard dismissal is local and restore returns focus', async ({ page }) => {
  const f = frame(page, 21),
    trigger = f.getByRole('button', { name: 'Dismiss Badge' });
  await trigger.press('Enter');
  await expect(f.getByRole('status')).toContainText('dismissed locally');
  await expect(f.locator('[data-badge-content]')).toBeHidden();
  const restore = f.getByRole('button', { name: 'Restore badge' });
  await expect(restore).toBeFocused();
  await restore.press('Enter');
  await expect(trigger).toBeFocused();
});
test('linked badge navigates to its actual local destination', async ({ page }) => {
  const f = frame(page, 23),
    link = f.getByRole('link', { name: 'Badge' });
  const href = await link.getAttribute('href');
  await link.press('Enter');
  expect(new URL(page.url()).hash).toBe(href);
  await expect(f.getByText('Badge link destination')).toBeVisible();
});
test('flag, initials and state marks do not require external artwork', async ({ page }) => {
  const flag = frame(page, 25);
  await expect(flag.getByText('USA')).toBeVisible();
  await expect(flag.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  const avatar = frame(page, 24);
  await expect(avatar.getByText('Alex', { exact: false }).first()).toBeVisible();
  await expect(avatar.locator('.avatar')).toHaveText('AL');
  await expect(avatar.locator('img')).toHaveCount(0);
  await expect(frame(page, 22).locator('.status-mark')).toHaveAttribute('aria-hidden', 'true');
});
test('no-script dismissal exposes a real named form submit value', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  try {
    const p = await ctx.newPage();
    await p.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    await frame(p, 21).getByRole('button', { name: 'Dismiss Badge' }).press('Enter');
    await expect.poll(() => new URL(p.url()).searchParams.get('dismissed')).toBe('Badge');
  } finally {
    await ctx.close();
  }
});
