import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/reference-patterns/#' + id);
  return page.locator('#' + id + ' [data-pattern-frame]');
};
test('search matches hidden search keywords and returns the real destination', async ({ page }) => {
  const root = await render(page, 'uiable-command-with-description');
  await root.getByRole('searchbox', { name: 'Search commands' }).fill('hierarchy');
  await expect(root.getByRole('link')).toHaveCount(1);
  const item = root.getByRole('link', { name: /Inspect component tree/ });
  await expect(item).toHaveAttribute('href', '#uiable-command-with-description-item-1');
  await expect(root.getByRole('status')).toHaveText('1 command available');
});
test('category filters and actual ranking reorder entries independently', async ({ page }) => {
  const root = await render(page, 'uiable-command-search-filter');
  await root.getByRole('button', { name: 'Open search and sort local reports' }).click();
  const dialog = root.getByRole('dialog');
  await dialog.getByRole('radio', { name: 'Quality' }).check();
  await expect(dialog.getByRole('link')).toHaveCount(2);
  await dialog.getByRole('radio', { name: 'Recently updated' }).check();
  await expect(dialog.getByRole('link').first()).toHaveText(/Styling regression/);
  await dialog.getByRole('radio', { name: 'Most viewed' }).check();
  await expect(dialog.getByRole('link').first()).toHaveText(/Accessibility review/);
  await dialog.getByRole('button', { name: 'Close command palette' }).click();
  await expect(root.getByRole('button', { name: 'Open search and sort local reports' })).toBeFocused();
});
test('a scoped shortcut from a visible result navigates to another matched link', async ({ page }) => {
  const root = await render(page, 'uiable-command-shortcuts');
  await root.getByRole('button', { name: 'Open focused result shortcuts' }).click();
  const canvas = root.getByRole('link', { name: /Canvas inspector/ });
  await canvas.focus();
  await canvas.press('Alt+Shift+F');
  await expect(page).toHaveURL(/#uiable-command-shortcuts-item-2$/);
  await expect(root.getByRole('dialog')).toBeHidden();
});
