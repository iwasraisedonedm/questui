import { expect, test } from '@playwright/test';
const path = process.env.REUI_UTILITY_TEST_URL ?? '/reference-variants/';
const f = (page, family, i) => page.locator('[data-variant-frame="reui-' + family + '-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('phone specimens show appropriate native availability and fake regional samples', async ({ page }) => {
  await expect(f(page, 'phone-input', 4).getByRole('textbox', { name: 'Sample phone number' })).toBeDisabled();
  await expect(f(page, 'phone-input', 8).getByRole('textbox')).toHaveAttribute('readonly', '');
  const country = f(page, 'phone-input', 7);
  await expect(country.getByRole('combobox', { name: 'Country calling code' })).toHaveValue('+44');
  await expect(country.getByRole('textbox', { name: 'Example UK number' })).toHaveValue(/7946/);
});
test('emoji reactions, custom keyword search, and shortcode suggestions work locally', async ({ page }) => {
  const reactions = f(page, 'emoji-picker', 3);
  await reactions.getByRole('button', { name: 'Add sample reaction' }).press('Enter');
  await reactions.getByRole('button', { name: /Smile/ }).press('Enter');
  await expect(reactions.locator('[data-reaction-count]')).toHaveText('1 reaction');
  const custom = f(page, 'emoji-picker', 5);
  await custom.getByRole('searchbox', { name: 'Search emoji' }).fill('terminal');
  await expect(custom.getByRole('button', { name: /Terminal ready/ })).toBeVisible();
  const shortcut = f(page, 'emoji-picker', 6);
  await shortcut.getByRole('textbox', { name: 'Type a sample shortcode' }).fill(':che');
  await shortcut.getByRole('button', { name: /:check:/ }).press('Enter');
  await expect(shortcut.getByRole('textbox', { name: 'Type a sample shortcode' })).toHaveValue('✅');
});
test('tree has real keyboard navigable branches and permission checks are distinct', async ({ page }) => {
  const tree = f(page, 'tree', 1);
  await expect(tree.getByRole('tree', { name: 'Sample folder tree' })).toBeVisible();
  const root = tree.getByRole('treeitem', { name: 'Workspace' }).first();
  await root.focus();
  await expect(root).toBeFocused();
  const permissions = f(page, 'tree', 7);
  await expect(permissions.getByRole('checkbox', { name: 'Publish changes' })).toBeDisabled();
  await permissions.getByRole('checkbox', { name: 'Edit examples' }).check();
  await expect(permissions.getByRole('checkbox', { name: 'Edit examples' })).toBeChecked();
});
test('sortable order moves with named controls and only persists sample IDs', async ({ page }) => {
  const area = f(page, 'sortable', 8);
  await area.getByRole('button', { name: 'Reset saved sample order' }).press('Enter');
  await area.getByRole('button', { name: 'Move Second example earlier' }).press('Enter');
  await expect(area.locator('[data-arrange-row]').first()).toContainText('Second example');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(area.locator('[data-arrange-row]').first()).toContainText('Second example');
  await area.getByRole('button', { name: 'Reset saved sample order' }).press('Enter');
  await expect(area.locator('[data-arrange-row]').first()).toContainText('First example');
});
test('kanban supports keyboard movement and restores a saved synthetic board', async ({ page }) => {
  const board = f(page, 'kanban', 6);
  await board.getByRole('button', { name: 'Reset saved sample board' }).press('Enter');
  await board.getByRole('combobox', { name: 'Move Review tokens' }).selectOption('done');
  await expect(board.locator('[data-lane="done"]')).toContainText('Review tokens');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(board.locator('[data-lane="done"]')).toContainText('Review tokens');
  await board.getByRole('button', { name: 'Reset saved sample board' }).press('Enter');
  await expect(board.locator('[data-lane="queued"]')).toContainText('Review tokens');
});
test('directory links and phone inputs are available without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const tree = f(page, 'tree', 5);
    await tree.getByRole('link', { name: 'index.astro' }).press('Enter');
    await expect(tree.getByText('index.astro: sample details.')).toBeVisible();
    await expect(f(page, 'phone-input', 1).getByRole('textbox', { name: 'Sample phone number' })).toBeVisible();
  } finally {
    await context.close();
  }
});
