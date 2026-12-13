import { expect, test } from '@playwright/test';
const path = process.env.REUI_MENU_TEST_URL ?? '/reference-variants/';
const f = (page, family, i) => page.locator('[data-variant-frame="reui-' + family + '-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('root keyboard navigation and local action return focus', async ({ page }) => {
  const menu = f(page, 'dropdown-menu', 1),
    root = menu.getByRole('button', { name: 'Open actions' });
  await root.press('ArrowDown');
  await expect(menu.getByRole('menuitem', { name: 'Inspect sample' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(menu.getByRole('menuitem', { name: 'Duplicate sample' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(menu.getByRole('status')).toContainText('Duplicate sample selected');
  await expect(root).toBeFocused();
});
test('submenu arrows cross two levels and Escape returns to the parent', async ({ page }) => {
  const area = f(page, 'dropdown-menu', 5);
  await area.getByRole('button', { name: 'Nested actions' }).press('ArrowDown');
  const share = area.getByRole('menuitem', { name: 'Share options' });
  await share.focus();
  await share.press('ArrowRight');
  const exports = area.getByRole('menuitem', { name: 'Export options' });
  await exports.focus();
  await exports.press('ArrowRight');
  const leaf = area.getByRole('menuitem', { name: 'Export as CSV' });
  await expect(leaf).toBeFocused();
  await leaf.press('Escape');
  await expect(exports).toBeFocused();
  await exports.press('ArrowRight');
  await leaf.press('Enter');
  await expect(area.getByRole('status')).toContainText('Export as CSV selected');
});
test('checkboxes toggle and radio items have exclusive state', async ({ page }) => {
  const checks = f(page, 'dropdown-menu', 6);
  await checks.getByRole('button', { name: 'Display preferences' }).press('ArrowDown');
  const guides = checks.getByRole('menuitemcheckbox', { name: 'Show guides' });
  await expect(guides).toHaveAttribute('aria-checked', 'false');
  await guides.press('Space');
  await expect(guides).toHaveAttribute('aria-checked', 'true');
  const radios = f(page, 'dropdown-menu', 7);
  await radios.getByRole('button', { name: 'Select density' }).press('ArrowDown');
  await radios.getByRole('menuitemradio', { name: 'Standard' }).press('Enter');
  await expect(radios.getByRole('menuitemradio', { name: 'Standard' })).toHaveAttribute('aria-checked', 'true');
  await expect(radios.getByRole('menuitemradio', { name: 'Compact' })).toHaveAttribute('aria-checked', 'false');
});
test('context menu supports mouse and keyboard in a modal', async ({ page }) => {
  const row = f(page, 'context-menu', 1);
  const target = row.locator('[data-app-context]');
  await target.click({ button: 'right' });
  await expect(row.getByRole('menu')).toBeVisible();
  await page.keyboard.press('Escape');
  const nested = f(page, 'context-menu', 10);
  await nested.getByRole('button', { name: 'Open note dialog' }).press('Enter');
  const dialog = nested.getByRole('dialog', { name: 'Context menu in a dialog' });
  const note = dialog.locator('[data-app-context]');
  await note.press('Shift+F10');
  await expect(dialog.getByRole('menuitem', { name: 'Inspect note' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeVisible();
  await expect(note).toBeFocused();
});
test('menu placements remain usable at phone width', async ({ page }) => {
  await page.setViewportSize({ width: 340, height: 780 });
  const area = f(page, 'dropdown-menu', 2);
  for (const side of ['top', 'left', 'right', 'bottom']) {
    const trigger = area.getByRole('button', { name: 'Open ' + side });
    await trigger.press('ArrowDown');
    const box = await area.locator('.tui-app-popup:popover-open').boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(341);
    await page.keyboard.press('Escape');
  }
});
test('native fallback exposes sample navigation without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const area = f(page, 'dropdown-menu', 1);
    await area.locator('summary').press('Enter');
    await area.getByRole('link', { name: 'Read sample notes' }).press('Enter');
    await expect(area.getByText('Sample notes. No workspace changed.')).toBeVisible();
  } finally {
    await context.close();
  }
});
