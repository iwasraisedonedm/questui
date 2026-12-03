import { test, expect } from '@playwright/test';

test('command palette claims only its opt-in chord and never hijacks editing', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/components/');
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog', { name: 'Command palette' })).toHaveCount(0);

  await page.goto('/playground/command-palette/');
  const trigger = page.getByRole('button', { name: 'Open commands' });
  const dialog = page.getByRole('dialog', { name: 'Command palette' });
  const search = page.getByRole('searchbox', { name: 'Search commands' });
  const input = page.getByRole('textbox', { name: 'Sample input' });
  const link = page.getByRole('link', { name: 'Full component catalog' });
  await expect(trigger).toHaveAttribute('aria-keyshortcuts', 'Control+K Meta+K');
  await input.press('Control+k');
  await expect(dialog).toHaveCount(0);
  await expect(input).toBeFocused();

  await link.focus();
  await link.evaluate((node) => {
    node.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true, isComposing: true }));
    node.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true, repeat: true }));
  });
  await expect(dialog).toHaveCount(0);
  await page.keyboard.press('Control+k');
  await expect(search).toBeFocused();
  await search.fill('send request');
  await expect(dialog.getByText('Unavailable')).toBeVisible();
  await expect(dialog.getByRole('status')).toHaveText('No available commands');
  await search.press('Enter');
  await expect(dialog).toBeVisible();
  await search.press('Escape');
  await expect(link).toBeFocused();

  await link.press('Meta+k');
  await search.fill('documentation focus');
  await search.press('ArrowDown');
  const result = dialog.getByRole('link', { name: /Jump to specimen notes/ });
  await expect(result).toBeFocused();
  await result.press('Enter');
  await expect(page).toHaveURL(/#command-notes$/);
  await expect(page.locator('#command-notes')).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
});

test('hotkey respects another modal and IME Enter does not activate an available result', async ({ page }) => {
  await page.goto('/playground/command-palette/');
  const root = page.locator('tui-command-palette');
  await page.evaluate(() => {
    const other = document.createElement('dialog');
    other.id = 'other-modal';
    const button = document.createElement('button');
    button.textContent = 'Other dialog';
    other.append(button);
    document.body.append(other);
    other.showModal();
  });
  await page.keyboard.press('Control+k');
  await expect(root.locator('dialog')).toBeHidden();
  await page.locator('#other-modal').evaluate((node) => node.close());
  await root.getByRole('button', { name: 'Open commands' }).click();
  const search = root.getByRole('searchbox');
  await search.fill('sample input');
  await search.evaluate((node) =>
    node.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true })),
  );
  await expect(root.locator('dialog')).toBeVisible();
  await search.press('Enter');
  await expect(page.locator('#command-input')).toBeFocused();
});

test('result shortcuts are scoped to visible results and never claim search keystrokes', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/reference-patterns/');
  const root = page.locator('[data-pattern-frame="uiable-command-shortcuts"]');
  await root.getByRole('button', { name: 'Open settings shortcuts' }).click();
  const dialog = root.getByRole('dialog', { name: 'Settings shortcuts' });
  const search = dialog.getByRole('searchbox');
  const theme = dialog.getByRole('link', { name: 'Theme and design tokens' });
  await expect(theme).toHaveAttribute('aria-keyshortcuts', 'Alt+Shift+T');
  await search.press('Alt+Shift+t');
  await expect(search).toBeFocused();
  await search.fill('inventory');
  await search.press('ArrowDown');
  const registry = dialog.getByRole('link', { name: 'Component registry index' });
  await expect(registry).toBeFocused();
  await registry.press('Alt+Shift+t');
  await expect(registry).toBeFocused();
  await search.fill('');
  await search.press('ArrowDown');
  await expect(theme).toBeFocused();
  await theme.press('Alt+Shift+t');
  await expect(page).toHaveURL(/\/design-system\/$/);
});

test('category and rank independently narrow actual links and preserve radio behavior', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/reference-patterns/');
  const root = page.locator('[data-pattern-frame="uiable-command-search-filter"]');
  const trigger = root.getByRole('button', { name: 'Search and filter' });
  await trigger.click();
  const dialog = root.getByRole('dialog', { name: 'Search and filter' });
  const matches = dialog.getByRole('link');
  const search = dialog.getByRole('searchbox');
  const category = dialog.getByRole('group', { name: 'Category' });
  const sort = dialog.getByRole('group', { name: 'Sort by' });
  await expect(category.getByRole('radio', { name: 'All', exact: true })).toBeChecked();
  await expect(matches.first()).toContainText('Design tokens');
  await category.getByRole('radio', { name: 'Design', exact: true }).check();
  await expect(matches).toHaveCount(2);
  await sort.getByRole('radio', { name: 'Name A–Z' }).check();
  await expect(matches.first()).toContainText('Design tokens');
  await sort.getByRole('radio', { name: 'Name A–Z' }).press('ArrowRight');
  await expect(sort.getByRole('radio', { name: 'Shortest title' })).toBeChecked();
  await expect(category.getByRole('radio', { name: 'Design', exact: true })).toBeChecked();
  await category.getByRole('radio', { name: 'Documentation' }).check();
  await expect(matches.first()).toContainText('Operating guide');
  await search.fill('download');
  await expect(matches).toHaveCount(1);
  await search.press('Escape');
  await expect(trigger).toBeFocused();
  await trigger.press('Enter');
  await expect(search).toHaveValue('');
  await expect(category.getByRole('radio', { name: 'Documentation' })).toBeChecked();
  await expect(sort.getByRole('radio', { name: 'Shortest title' })).toBeChecked();
  await search.press('Enter');
  await expect(page).toHaveURL(/\/operations-guide\/$/);
});
