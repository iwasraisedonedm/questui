import { expect, test } from '@playwright/test';
const path = process.env.REUI_FIELD_COMMAND_TEST_URL ?? '/reference-variants/';
const f = (page, family, i) => page.locator('[data-variant-frame="reui-' + family + '-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('field layouts have associated names and accessible descriptions', async ({ page }) => {
  const group = f(page, 'field', 1);
  await expect(group.getByRole('textbox', { name: 'Project address' })).toHaveAccessibleDescription(
    'A local sample URL prefix.',
  );
  await expect(group.getByRole('spinbutton', { name: 'Budget in dollars' })).toHaveValue('25');
  const responsive = f(page, 'field', 9);
  await expect(responsive.getByRole('textbox', { name: 'Workspace name' })).toHaveAccessibleDescription(
    'Use a short title for the local example.',
  );
  await page.setViewportSize({ width: 340, height: 700 });
  await expect(responsive.getByRole('combobox', { name: 'Default region' })).toBeVisible();
});
test('native checkboxes, sliders, and switches retain application state', async ({ page }) => {
  const field = f(page, 'field', 5),
    range = field.getByRole('slider');
  await range.focus();
  for (let i = 0; i < 15; i++) await range.press('ArrowRight');
  await expect(field.locator('[data-tui-slider-output]')).toHaveText('75%');
  const alerts = field.getByRole('switch', { name: 'Show workspace alerts' });
  await alerts.press('Space');
  await expect(alerts).not.toBeChecked();
  const access = f(page, 'field', 8);
  await expect(access.getByRole('checkbox', { name: 'Owner publish' })).toBeDisabled();
  await access.getByRole('checkbox', { name: 'Viewer edit' }).check();
  await expect(access.getByRole('checkbox', { name: 'Viewer edit' })).toBeChecked();
});
test('field validation errors clear on input and only local result is reported', async ({ page }) => {
  const form = f(page, 'field', 11),
    email = form.getByRole('textbox', { name: /Contact email/ }),
    workspace = form.getByRole('textbox', { name: /Workspace ID/ });
  await expect(email).toHaveAttribute('aria-invalid', 'true');
  await email.fill('sample@example.com');
  await workspace.fill('example-id');
  await expect(email).not.toHaveAttribute('aria-invalid');
  await form.getByRole('button', { name: 'Save sample' }).press('Enter');
  await expect(form.getByRole('status')).toContainText('Nothing was sent.');
});
test('inline command search uses path aliases and keyboard navigation', async ({ page }) => {
  const files = f(page, 'command', 5),
    search = files.getByRole('searchbox');
  await search.fill('date time');
  await search.press('ArrowDown');
  const found = files.getByRole('link', { name: /Calendar\.astro/ });
  await expect(found).toBeFocused();
  await expect(files.getByRole('link', { name: /Header\.astro/ })).toBeHidden();
  await found.press('Enter');
  await expect(files.getByText('Calendar.astro: local sample destination.')).toBeVisible();
});
test('dialog actions and scoped keyboard shortcuts reach local destinations', async ({ page }) => {
  const area = f(page, 'command', 7),
    open = area.getByRole('button', { name: 'Open sample commands' });
  await open.press('Enter');
  const dialog = area.getByRole('dialog', { name: 'Sample command palette' });
  await expect(dialog.getByRole('searchbox')).toBeFocused();
  await dialog.getByRole('searchbox').press('ArrowDown');
  const theme = dialog.getByRole('link', { name: 'Compare preview themes' });
  await expect(theme).toHaveAttribute('aria-keyshortcuts', 'Alt+Shift+T');
  await page.keyboard.press('Alt+Shift+T');
  await expect(area.getByText('Compare preview themes: local sample destination.')).toBeVisible();
});
test('favorites filter changes results and no-script actions remain real links', async ({ page, browser }) => {
  const area = f(page, 'command', 8);
  await area.getByRole('radio', { name: 'Favorites' }).check();
  await expect(area.getByRole('link', { name: 'Form recipes' })).toBeHidden();
  await expect(area.getByRole('link', { name: 'Token reference' })).toBeVisible();
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const plain = await context.newPage();
    await plain.goto(path, { waitUntil: 'domcontentloaded' });
    const fallback = f(plain, 'command', 7);
    await fallback.getByRole('link', { name: 'Open workspace', exact: true }).press('Enter');
    await expect(fallback.getByText('Open workspace: local sample destination.')).toBeVisible();
  } finally {
    await context.close();
  }
});
