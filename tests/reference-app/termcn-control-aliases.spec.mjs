import { expect, test } from '@playwright/test';
const panel = (page) => page.locator('[data-termcn-preview]');
test('modal uses a true modal dialog, handles Escape and restores focus', async ({ page }) => {
  await page.goto('/termcn/modal-demo/');
  const root = panel(page),
    button = root.getByRole('button', { name: 'Review publication' });
  await button.click();
  const dialog = root.getByRole('dialog', { name: 'Confirm publication' });
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((el) => el.matches(':modal'))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(button).toBeFocused();
});
test('field exposes its own validation details, and valid text succeeds locally', async ({ page }) => {
  await page.goto('/termcn/form-field-demo/');
  const root = panel(page),
    input = root.getByRole('textbox', { name: 'Workspace name' });
  await root.getByRole('button', { name: 'Validate field' }).click();
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await expect(input).toHaveAccessibleDescription(/must contain at least three/);
  await input.fill('check');
  await root.getByRole('button', { name: 'Validate field' }).click();
  await expect(root.getByRole('status')).toHaveText('Workspace name accepted.');
});
test('the multiple select reports independent chosen values', async ({ page }) => {
  await page.goto('/termcn/multi-select-demo/');
  const root = panel(page);
  await root.getByLabel('Destinations').selectOption(['Status feed', 'Release notes']);
  await expect(root.getByRole('status')).toHaveText('Status feed, Release notes selected.');
});
test('keyboard shortcuts invoke genuine local actions', async ({ page }) => {
  await page.goto('/termcn/keyboard-shortcuts-demo/');
  const root = panel(page);
  await root.getByRole('region', { name: 'Local shortcut surface' }).focus();
  await page.keyboard.press('/');
  await expect(root.getByRole('textbox', { name: 'Local search' })).toBeFocused();
});
