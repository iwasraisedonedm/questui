import { expect, test } from '@playwright/test';
const part = (page, id) => page.locator('#' + id + ' [data-pattern-frame]');
test('arrow navigation skips the disabled tab and activates the next panel', async ({ page }) => {
  const id = 'nine-tabs-disabled-demo';
  await page.goto('/reference-patterns/#' + id);
  const root = part(page, id);
  await root.getByRole('tab', { name: 'Preview' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(root.getByRole('tab', { name: 'Archive' })).toBeFocused();
  await expect(root.getByRole('tabpanel', { name: 'Archive' })).toBeVisible();
});
test('a left-side drawer opens as a modal and responds to Escape', async ({ page }) => {
  const id = 'nine-sheet-sides-demo';
  await page.goto('/reference-patterns/#' + id);
  const root = part(page, id);
  await root.getByRole('button', { name: 'Open left' }).click();
  const dialog = root.getByRole('dialog', { name: 'left preview' });
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((x) => x.matches(':modal'))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});
test('pagination links change the fixture page and current-page semantics', async ({ page }) => {
  const id = 'nine-pagination-demo';
  await page.goto('/reference-patterns/#' + id);
  const root = part(page, id);
  await root.getByRole('link', { name: 'Next page' }).click();
  await expect(root.getByRole('status').filter({ hasText: 'Showing fixture page 4 of 7.' })).toBeVisible();
  await expect(root.locator('.study-page:visible [aria-current="page"]')).toHaveText('4');
});
test('custom positioning falls back to a fully visible tooltip on small screens', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  const id = 'nine-tooltip-custom-position-demo';
  await page.goto('/reference-patterns/#' + id);
  const p = part(page, id);
  await p.getByRole('button', { name: 'Build details' }).focus();
  await expect(p.getByRole('tooltip')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('tooltip placement responds to its actual catalog cell, not to the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 860, height: 760 });
  const id = 'nine-tooltip-custom-position-demo';
  await page.goto('/reference-patterns/#' + id);
  const root = page.locator('#' + id + ' [data-pattern-frame]');
  const trigger = root.getByRole('button', { name: 'Build details' });
  await trigger.focus();
  const tooltip = root.getByRole('tooltip');
  await expect(tooltip).toBeVisible();
  expect(
    await trigger.evaluate((node) => node.closest('[data-tui-tooltip]').getAttribute('data-tui-tooltip-side')),
  ).toBe(null);
  const bounds = await root.boundingBox(),
    popup = await tooltip.boundingBox();
  expect(bounds).not.toBeNull();
  expect(popup).not.toBeNull();
  expect(popup.x + popup.width).toBeLessThanOrEqual(bounds.x + bounds.width + 1);
});
