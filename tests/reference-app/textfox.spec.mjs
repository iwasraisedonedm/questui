import { expect, test } from '@playwright/test';

async function open(page) {
  await page.goto('/textfox/browser-workspace/');
  const root = page.locator('[data-textfox-preview] textfox-workspace');
  await expect(root.getByRole('button', { name: 'Find', exact: true })).toBeEnabled();
  return root;
}
const addr = (root) => root.getByRole('textbox', { name: 'Local address' });
const panel = (root) => root.getByRole('tabpanel');
const back = (root) => root.getByRole('button', { name: 'Go back' });
const forward = (root) => root.getByRole('button', { name: 'Go forward' });
const find = (root) => root.getByRole('button', { name: 'Find', exact: true });
const tabs = (root) => root.getByRole('tablist', { name: 'Workspace tabs' });
const tab = (root, title) => tabs(root).getByRole('tab', { name: title, exact: true });
const match = (root) => root.locator('[data-find-status]');
async function go(root, path) {
  const field = addr(root);
  await field.fill(path);
  await field.press('Enter');
}

test('independent two-tab navigation, find wrapping and neighbor focus', async ({ page }) => {
  const root = await open(page);
  await go(root, '/guide');
  await go(root, '/signals');
  await back(root).click();
  await expect(addr(root)).toHaveValue('/guide');
  await root.getByRole('button', { name: 'New tab', exact: true }).click();
  await go(root, '/signals');
  await expect(back(root)).toBeEnabled();
  await expect(forward(root)).toBeDisabled();
  await find(root).click();
  const search = root.getByRole('searchbox', { name: 'Find in active tab' });
  await search.fill('Relay');
  await expect(match(root)).toHaveText('Match 1 of 2.');
  await search.press('Enter');
  await expect(match(root)).toHaveText('Match 2 of 2.');
  await search.press('Enter');
  await expect(match(root)).toHaveText('Match 1 of 2.');
  await search.press('Shift+Enter');
  await expect(match(root)).toHaveText('Match 2 of 2.');
  await tab(root, 'Field guide').click();
  await expect(match(root)).toHaveText('Type to search this tab.');
  await search.fill('Relay');
  await expect(match(root)).toHaveText('No matches in this tab.');
  await forward(root).click();
  await expect(addr(root)).toHaveValue('/signals');
  await expect(match(root)).toHaveText('Match 1 of 2.');
  await back(root).click();
  await expect(addr(root)).toHaveValue('/guide');
  await tab(root, 'Signal register').click();
  await expect(match(root)).toHaveText('Match 2 of 2.');
  await search.press('Escape');
  await expect(find(root)).toBeFocused();
  await root.getByRole('button', { name: 'Close tab', exact: true }).click();
  await expect(tab(root, 'Field guide')).toBeFocused();
  await expect(panel(root)).toHaveCount(1);
  await expect(forward(root)).toBeEnabled();
});

test('vertical keyboard navigation, unique panels and browser shortcuts', async ({ page }) => {
  const root = await open(page);
  await go(root, '/guide');
  await root.getByRole('button', { name: 'New tab', exact: true }).click();
  await go(root, '/about');
  const about = tab(root, 'About'),
    guide = tab(root, 'Field guide');
  await about.focus();
  await about.press('ArrowUp');
  await expect(guide).toBeFocused();
  await expect(guide).toHaveAttribute('aria-selected', 'true');
  await expect(panel(root)).toContainText('Field guide');
  const routed = await guide.evaluate((el) =>
    ['l', 'f', 't', 'w'].map((key) =>
      el.dispatchEvent(new KeyboardEvent('keydown', { key, ctrlKey: true, bubbles: true, cancelable: true })),
    ),
  );
  expect(routed).toEqual([true, true, true, true]);
  await guide.press('End');
  await expect(about).toBeFocused();
  await about.press('Delete');
  await expect(guide).toBeFocused();
  await expect(tab(root, 'About')).toHaveCount(0);
});

test('invalid addresses neither load a page nor replace tab history', async ({ page }) => {
  const root = await open(page);
  await go(root, '/guide');
  await go(root, '/signals');
  await back(root).click();
  const documentUrl = page.url();
  await go(root, 'https://example.test/');
  await expect(addr(root)).toHaveAttribute('aria-invalid', 'true');
  await expect(panel(root)).toContainText('Field guide');
  await expect(forward(root)).toBeEnabled();
  expect(page.url()).toBe(documentUrl);
  await forward(root).click();
  await expect(addr(root)).toHaveValue('/signals');
});

test('menu focus and settings apply across workspace tabs only', async ({ page }) => {
  const root = await open(page);
  const menu = root.getByText('Menu', { exact: true });
  await menu.click();
  await root.getByRole('button', { name: 'Settings', exact: true }).focus();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(root.locator('[data-menu]')).not.toHaveAttribute('open', '');
  await menu.click();
  await root.getByRole('button', { name: 'Settings', exact: true }).click();
  await expect(menu).toBeFocused();
  await panel(root).getByLabel('Show bookmark rail').uncheck();
  await panel(root).getByLabel('Tab density').selectOption('compact');
  await expect(root.getByRole('navigation', { name: 'Local bookmarks' })).toBeHidden();
  await expect(root).toHaveAttribute('data-density', 'compact');
  await root.getByRole('button', { name: 'New tab', exact: true }).click();
  await go(root, '/settings');
  await expect(panel(root).getByLabel('Show bookmark rail')).not.toBeChecked();
  await expect(panel(root).getByLabel('Tab density')).toHaveValue('compact');
});

test('collapsed mobile sidebar preserves history, find and focus after close', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  const root = await open(page);
  await go(root, '/guide');
  await go(root, '/signals');
  await back(root).click();
  await root.getByRole('button', { name: 'New tab', exact: true }).click();
  await go(root, '/signals');
  const summary = root.locator('[data-sidebar] > summary');
  await summary.click();
  await expect(tabs(root)).toBeHidden();
  await find(root).click();
  const search = root.getByRole('searchbox', { name: 'Find in active tab' });
  await search.fill('Relay');
  await search.press('Enter');
  await expect(match(root)).toHaveText('Match 2 of 2.');
  await search.press('Escape');
  await root.getByRole('button', { name: 'Close tab', exact: true }).click();
  await expect(summary).toBeFocused();
  await expect(addr(root)).toHaveValue('/guide');
  await expect(forward(root)).toBeEnabled();
  await summary.click();
  await expect(tab(root, 'Field guide')).toHaveAttribute('aria-selected', 'true');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
