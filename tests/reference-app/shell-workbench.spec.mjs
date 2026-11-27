import { expect, test } from '@playwright/test';

test('application shell shows its activity, inspector, and responsive split without overflow', async ({ page }) => {
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/shell-workbench/');
    await expect(page.getByRole('heading', { name: 'Shell Workbench' })).toBeVisible();
    await expect(
      page.getByRole('navigation', { name: 'Activity bar' }).getByRole('link', { name: 'Workspace' }),
    ).toHaveAttribute('aria-current', 'page');
    await expect(page.getByText('Fixture activity: ready')).toBeVisible();
    await expect(page.getByRole('complementary', { name: 'Workspace inspector' })).toContainText('Fixture');
    await expect(page.getByRole('group', { name: 'Workspace status' })).toContainText('Connection: Offline');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  const range = page.getByRole('slider', { name: 'Preview pane width' });
  await range.focus();
  await range.press('ArrowRight');
  await expect(page.locator('[data-pane-output]')).toHaveText('59%');
});

test('shell navigation uses native disclosures and the palette returns focus after Escape', async ({ page }) => {
  await page.goto('/shell-workbench/');
  const button = page.getByRole('button', { name: 'Open workspace commands' });
  await button.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Command palette' });
  const search = dialog.getByRole('searchbox', { name: 'Search commands' });
  await expect(search).toBeFocused();
  await search.fill('inspector');
  await expect(dialog.getByRole('status')).toHaveText('1 command available');
  await search.press('ArrowDown');
  await expect(dialog.getByRole('link', { name: 'Workspace inspector' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(button).toBeFocused();
  const menu = page.getByRole('navigation', { name: 'Application menu' });
  await menu.locator('summary').press('Enter');
  await expect(menu.getByRole('link', { name: 'Fixture preview' })).toHaveAttribute('href', '#fixture-preview');
  const switcher = page.getByRole('navigation', { name: 'Switch workspace' });
  await switcher.locator('summary').press('Enter');
  await expect(switcher.getByRole('link', { name: /Shell workbench/ })).toHaveAttribute('aria-current', 'page');
});
