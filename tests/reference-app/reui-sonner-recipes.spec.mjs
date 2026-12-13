import { expect, test } from '@playwright/test';
const path = process.env.REUI_SONNER_TEST_URL ?? '/reference-variants/';
const recipe = (page, n) => page.locator('[data-variant-frame="reui-sonner-' + n + '"]');
const notice = (f) => f.locator('[data-toast-stack-items] tui-toast');
test.beforeEach(async ({ page }) => await page.goto(path, { waitUntil: 'domcontentloaded' }));
test('creates a named notice and restores focus to its trigger on dismissal', async ({ page }) => {
  const f = recipe(page, 1),
    trigger = f.getByRole('button', { name: 'Create sample event' });
  await trigger.press('Enter');
  await expect(notice(f)).toHaveCount(1);
  await expect(f.getByRole('status')).toContainText('Event created');
  await f.getByRole('button', { name: 'Dismiss notification' }).press('Enter');
  await expect(notice(f)).toHaveCount(0);
  await expect(trigger).toBeFocused();
});
test('applies six scoped positions and exposes named outcome variants', async ({ page }) => {
  const f = recipe(page, 3);
  for (const [i, label] of [
    'Top left',
    'Top center',
    'Top right',
    'Bottom left',
    'Bottom center',
    'Bottom right',
  ].entries()) {
    await f.getByRole('button', { name: label }).click();
    await expect(f.locator('tui-toast-stack')).toHaveAttribute('data-notice-position', String(i));
    await expect(notice(f)).toHaveCount(1);
  }
  const v = recipe(page, 4);
  await v.getByRole('button', { name: 'Error', exact: true }).click();
  await expect(notice(v).locator('[data-toast-panel]')).toHaveClass(/tui-feedback--danger/);
});
test('timed previews pause on keyboard focus and offer a persistent alternative', async ({ page }) => {
  await page.clock.install();
  const f = recipe(page, 5);
  await f.getByRole('button', { name: '2 seconds' }).click();
  const close = f.getByRole('button', { name: 'Dismiss notification' });
  await close.focus();
  await page.clock.runFor(2500);
  await expect(notice(f)).toHaveCount(1);
  await f.getByRole('button', { name: 'Keep open' }).focus();
  await page.mouse.move(1, 1);
  await page.clock.runFor(2500);
  await expect(notice(f)).toHaveCount(0);
  await f.getByRole('button', { name: 'Keep open' }).click();
  await page.clock.runFor(12000);
  await expect(notice(f)).toHaveCount(1);
});
test('undo, confirmation, and cancellation never change external data', async ({ page }) => {
  const f = recipe(page, 6);
  await f.getByRole('button', { name: 'Archive sample' }).click();
  await f.getByRole('button', { name: 'Undo archive' }).press('Enter');
  await expect(notice(f)).toHaveCount(1);
  await expect(notice(f)).toContainText('Sample restored');
  const confirm = recipe(page, 8);
  await confirm.getByRole('button', { name: 'Review deletion' }).click();
  await confirm.getByRole('button', { name: 'Cancel sample deletion' }).press('Enter');
  await expect(notice(confirm)).toHaveCount(0);
  await confirm.getByRole('button', { name: 'Review deletion' }).click();
  await confirm.getByRole('button', { name: 'Confirm deletion' }).press('Enter');
  await expect(notice(confirm)).toContainText('Sample deletion confirmed');
});
test('promise and upload settle in place with one notice and real progress value', async ({ page }) => {
  const build = recipe(page, 7);
  await build.getByRole('button', { name: 'Run sample build' }).click();
  await expect(notice(build)).toContainText('Building sample');
  await expect(notice(build)).toContainText('Sample build complete');
  await expect(notice(build)).toHaveCount(1);
  const staged = recipe(page, 21);
  await staged.getByRole('button', { name: 'Start staged upload' }).click();
  await expect(staged.getByRole('progressbar', { name: 'Sample upload progress' })).toBeVisible();
  await expect(staged.locator('progress')).toHaveAttribute('value', '100');
  await expect(notice(staged)).toContainText('Upload complete');
  await expect(notice(staged)).toHaveCount(1);
});
test('includes local reviewer avatars and does not show idle controls without script', async ({ page, browser }) => {
  const f = recipe(page, 17);
  await f.getByRole('button', { name: 'Show reviewers' }).click();
  await expect(f.getByRole('img', { name: 'Lee Tang' })).toBeVisible();
  await expect(f.getByRole('img', { name: 'River Shaw' })).toBeVisible();
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const plain = await context.newPage();
    await plain.goto(path, { waitUntil: 'domcontentloaded' });
    await expect(recipe(plain, 1).getByRole('button', { name: 'Create sample event' })).toBeHidden();
    await expect(recipe(plain, 1).getByText(/generated locally/)).toBeVisible();
  } finally {
    await context.close();
  }
});
