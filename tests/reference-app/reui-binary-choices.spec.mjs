import { expect, test } from '@playwright/test';

test.setTimeout(50_000);
const path = process.env.REUI_BINARY_TEST_URL ?? '/reference-variants/';
const frame = (page, id) => page.locator('[data-variant-frame="reui-' + id + '"]');
test.beforeEach(async ({ page }) => {
  await page.goto(path, { waitUntil: 'domcontentloaded' });
});

test('uses native checkbox states, disabled semantics, and described errors', async ({ page }) => {
  const box = frame(page, 'checkbox-1').getByRole('checkbox', { name: 'Basic checkbox' });
  await box.press('Space');
  await expect(box).toBeChecked();
  const disabled = frame(page, 'checkbox-2').getByRole('checkbox');
  await expect(disabled).toBeChecked();
  await expect(disabled).toBeDisabled();
  const invalid = frame(page, 'checkbox-3').getByRole('checkbox');
  await expect(invalid).toHaveAttribute('aria-invalid', 'true');
  await expect(invalid).toHaveAccessibleDescription('Select this option to continue.');
  const mixed = frame(page, 'checkbox-4').getByRole('checkbox');
  await expect(mixed).toBeChecked({ indeterminate: true });
  await mixed.press('Space');
  await expect(mixed).toBeChecked();
  await expect(mixed).not.toBeChecked({ indeterminate: true });
});

test('nested masters derive state and submit only the enabled selected leaves', async ({ page }) => {
  const f = frame(page, 'checkbox-16');
  await f.evaluate((root) => {
    const node = root.querySelector('tui-reui-binary');
    const form = document.createElement('form');
    node.before(form);
    form.append(node);
  });
  const admin = f.getByRole('checkbox', { name: 'Administration', exact: true });
  const users = f.getByRole('checkbox', { name: 'Select all user management' });
  const roles = f.getByRole('checkbox', { name: 'Select all role management' });
  await expect(admin).toBeChecked({ indeterminate: true });
  await expect(users).toBeChecked({ indeterminate: true });
  await expect(roles).toBeChecked({ indeterminate: true });
  await users.press('Space');
  await expect(f.getByRole('checkbox', { name: 'Edit users' })).toBeChecked();
  await expect(roles).toBeChecked({ indeterminate: true });
  await admin.press('Space');
  await expect(admin).toBeChecked();
  const values = await f.locator('form').evaluate((el) => [...new FormData(el).entries()]);
  expect(values).toEqual(
    ['read-users', 'create-users', 'edit-users', 'read-roles', 'assign-roles'].map((value) => ['selection', value]),
  );
  await f.locator('form').evaluate((form) => form.reset());
  await expect(admin).toBeChecked({ indeterminate: true });
  await expect(f.getByRole('checkbox', { name: 'Edit users' })).not.toBeChecked();
});

test('task completion and per-option switch choices remain independent', async ({ page }) => {
  const task = frame(page, 'checkbox-7').getByRole('checkbox', { name: 'Review release checklist' });
  await expect(task).toBeChecked();
  const text = frame(page, 'checkbox-7').getByText('Review release checklist');
  await expect(text).toHaveCSS('text-decoration-line', 'line-through');
  await task.press('Space');
  await expect(text).toHaveCSS('text-decoration-line', 'none');
  const table = frame(page, 'switch-13');
  await table.getByRole('switch', { name: 'Line numbers' }).press('Space');
  await expect(table.getByRole('switch', { name: 'Line numbers' })).toBeChecked();
  await expect(table.getByRole('switch', { name: 'Auto-save' })).toBeChecked();
  await expect(frame(page, 'switch-14').getByRole('switch', { name: 'CDN caching' })).not.toBeChecked();
  await expect(frame(page, 'switch-3').getByRole('switch', { name: 'Disabled (off)' })).toBeDisabled();
});

test('help uses keyboard focus and Escape without toggling the field', async ({ page }) => {
  const f = frame(page, 'checkbox-20');
  const help = f.getByRole('button', { name: 'About Include archived records' });
  await help.focus();
  await expect(f.getByRole('tooltip')).toBeVisible();
  await help.press('Escape');
  await expect(f.getByRole('tooltip')).toBeHidden();
  await expect(help).toBeFocused();
  await expect(f.getByRole('checkbox')).not.toBeChecked();
});

test('cleanup confirmation cancels safely and only changes the local preference on approval', async ({ page }) => {
  const f = frame(page, 'switch-12');
  const sw = f.getByRole('switch', { name: 'Clear local data on sign-out' });
  await sw.press('Space');
  const dialog = f.getByRole('dialog', { name: 'Enable sample cleanup?' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeFocused();
  await dialog.getByRole('button', { name: 'Cancel' }).press('Escape');
  await expect(dialog).toBeHidden();
  await expect(sw).toBeFocused();
  await expect(sw).not.toBeChecked();
  await sw.press('Space');
  await dialog.getByRole('button', { name: 'Enable sample' }).press('Enter');
  await expect(dialog).toBeHidden();
  await expect(sw).toBeFocused();
  await expect(sw).toBeChecked();
  await sw.press('Space');
  await expect(sw).not.toBeChecked();
  await expect(dialog).toBeHidden();
});

test('without scripts native picks work and guarded controls remain unavailable', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 820 } });
  try {
    const page = await context.newPage();
    await page.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const f = frame(page, 'checkbox-16');
    await f.getByRole('checkbox', { name: 'Edit users' }).press('Space');
    await expect(f.getByRole('checkbox', { name: 'Edit users' })).toBeChecked();
    await expect(f.getByRole('checkbox', { name: 'Administration', exact: true })).toBeHidden();
    await expect(frame(page, 'switch-12').getByRole('switch')).toBeDisabled();
    const grid = frame(page, 'switch-14');
    expect(await grid.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  } finally {
    await context.close();
  }
});
