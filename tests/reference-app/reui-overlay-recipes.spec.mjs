import { expect, test } from '@playwright/test';
const path = process.env.REUI_OVERLAY_TEST_URL ?? '/reference-variants/';
const f = (page, family, i) => page.locator('[data-variant-frame="reui-' + family + '-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('alert confirmation focuses the safe action first and Escape restores focus', async ({ page }) => {
  const frame = f(page, 'alert-dialog', 5),
    opener = frame.getByRole('button', { name: 'Review deletion' });
  await opener.press('Enter');
  const alert = frame.getByRole('alertdialog', { name: 'Delete sample record?' });
  await expect(alert.getByRole('button', { name: 'Cancel' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(alert).toBeHidden();
  await expect(opener).toBeFocused();
});
test('local confirm announces the sample action and no network side effect', async ({ page }) => {
  const frame = f(page, 'alert-dialog', 5);
  await frame.getByRole('button', { name: 'Review deletion' }).press('Enter');
  await frame.getByRole('button', { name: 'Delete sample', exact: true }).press('Enter');
  await expect(frame.getByRole('status')).toContainText('Nothing was sent.');
  await expect(frame.getByRole('alertdialog')).toBeHidden();
});
test('nested confirmation returns focus to its parent and preserves the draft', async ({ page }) => {
  const frame = f(page, 'alert-dialog', 6);
  await frame.getByRole('button', { name: 'Open draft editor' }).press('Enter');
  const draft = frame.getByRole('textbox', { name: 'Draft note' });
  await draft.fill('my local draft');
  const opener = frame.getByRole('button', { name: 'Review discard' });
  await opener.press('Enter');
  await expect(frame.getByRole('alertdialog')).toBeVisible();
  await frame.getByRole('button', { name: 'Keep editing' }).press('Enter');
  await expect(opener).toBeFocused();
  await expect(draft).toHaveValue('my local draft');
});
test('a dialog without a header close still has an explicit named exit', async ({ page }) => {
  const frame = f(page, 'dialog', 4);
  await frame.getByRole('button', { name: 'Open close-free header' }).press('Enter');
  await expect(frame.getByRole('button', { name: 'Close dialog' })).toBeHidden();
  await frame.getByRole('button', { name: 'Close', exact: true }).press('Enter');
  await expect(frame.getByRole('dialog')).toBeHidden();
});
test('sticky actions stay usable while the internal region scrolls', async ({ page }) => {
  const frame = f(page, 'dialog', 3);
  await frame.getByRole('button', { name: 'Review settings' }).press('Enter');
  const scroller = frame.getByRole('region', { name: 'Scrollable details' });
  expect(await scroller.evaluate((node) => node.scrollHeight > node.clientHeight)).toBeTruthy();
  await scroller.evaluate((node) => {
    node.scrollTop = node.scrollHeight;
  });
  await expect(frame.getByRole('button', { name: 'Apply settings' })).toBeInViewport();
});
test('drawer opens on all four sides with an explicit close and focus return', async ({ page }) => {
  const frame = f(page, 'drawer', 5);
  for (const side of ['top', 'right', 'bottom', 'left']) {
    const opener = frame.getByRole('button', { name: 'Open ' + side + ' panel' });
    await opener.press('Enter');
    const dialog = frame.getByRole('dialog', { name: 'Workspace panel: ' + side });
    await expect(dialog).toHaveClass(new RegExp('tui-drawer--' + side));
    await dialog.getByRole('button', { name: 'Close panel', exact: true }).last().press('Enter');
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  }
});
test('sheet profile keeps edits and the wide dialog gives its action the full width', async ({ page }) => {
  const profile = f(page, 'sheet', 1);
  await profile.getByRole('button', { name: 'Edit profile' }).press('Enter');
  await profile.getByRole('textbox', { name: 'Display name' }).fill('New sample');
  await profile.getByRole('button', { name: 'Save sample profile' }).press('Enter');
  await expect(profile.getByRole('status')).toContainText('Confirmed');
  const wide = f(page, 'dialog', 10);
  await wide.getByRole('button', { name: 'Open setup' }).press('Enter');
  const button = wide.getByRole('button', { name: 'Finish sample setup' });
  await expect(button).toBeVisible();
  const [control, form] = await Promise.all([button.boundingBox(), wide.locator('.wide-action').boundingBox()]);
  expect(control.width / form.width).toBeGreaterThan(0.95);
});
