import { expect, test } from '@playwright/test';
const path = process.env.REUI_TOOLTIP_TEST_URL ?? '/reference-variants/';
const recipe = (page, n) => page.locator('[data-variant-frame="reui-tooltip-' + n + '"]');
test.beforeEach(async ({ page }) => {
  await page.goto(path, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(
    () => !document.querySelector('[data-tooltip-recipe="basic"] [data-tui-tooltip]').hasAttribute('tabindex'),
  );
});
test('focus, accessible description and Escape keep focus on the trigger', async ({ page }) => {
  const f = recipe(page, 1);
  const button = f.getByRole('button', { name: 'Add to library' });
  const tip = f.locator('[role=tooltip]');
  await expect(tip).toBeHidden();
  await button.focus();
  await expect(tip).toBeVisible();
  await expect(button).toHaveAccessibleDescription('Add to library');
  await button.press('Escape');
  await expect(tip).toBeHidden();
  await expect(button).toBeFocused();
  await page.keyboard.press('Tab');
  await button.focus();
  await expect(tip).toBeVisible();
});
test('placement examples remain inside a narrow phone viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  const f = recipe(page, 2);
  await f.scrollIntoViewIfNeeded();
  for (const side of ['Top', 'Left', 'Right', 'Bottom']) {
    const button = f.getByRole('button', { name: side });
    await button.focus();
    const tip = f.locator('.placement-' + side.toLowerCase() + ' [role=tooltip]');
    await expect(tip).toBeVisible();
    const b = await tip.boundingBox();
    expect(b.x).toBeGreaterThanOrEqual(0);
    expect(b.x + b.width).toBeLessThanOrEqual(321);
  }
});
test('disabled button stays disabled with a separate focusable rationale', async ({ page }) => {
  const f = recipe(page, 12);
  const group = f.getByRole('group', { name: 'Why deletion is disabled' });
  await expect(f.getByRole('button', { name: 'Delete project' })).toBeDisabled();
  await group.focus();
  await expect(group).toBeFocused();
  await expect(group).toHaveAccessibleDescription('You need admin access to delete projects.');
});
test('rich hints never contain actionable controls', async ({ page }) => {
  const f = recipe(page, 14);
  await f.locator('[data-tui-tooltip]').focus();
  const tip = f.getByRole('tooltip');
  await expect(tip).toContainText('2.4 MB');
  await expect(tip.getByText('Verified')).toBeVisible();
  await expect(page.locator('[role=tooltip] :is(button,a[href],input,[tabindex])')).toHaveCount(0);
});
test('actionable information uses keyboard-accessible native disclosures', async ({ page }) => {
  const f = recipe(page, 5);
  const summary = f.locator('summary');
  await summary.press('Enter');
  const link = f.getByRole('link', { name: 'View all notifications' });
  await expect(link).toBeVisible();
  await link.press('Enter');
  await expect(f.getByText('Sample inbox. No data was sent.')).toBeVisible();
  await link.press('Escape');
  await expect(f.locator('details')).not.toHaveAttribute('open');
  await expect(summary).toBeFocused();
});
test('no JavaScript leaves native links and disabled hints available', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const panel = recipe(page, 10);
    await panel.locator('summary').press('Enter');
    await expect(panel.getByRole('link', { name: 'Compare sample plans' })).toBeVisible();
    const f = recipe(page, 12);
    await f.getByRole('group', { name: 'Why deletion is disabled' }).focus();
    await expect(f.getByRole('tooltip')).toBeVisible();
  } finally {
    await context.close();
  }
});
