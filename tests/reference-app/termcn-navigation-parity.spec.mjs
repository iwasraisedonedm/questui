import { expect, test } from '@playwright/test';
const panel = (page) => page.locator('[data-termcn-preview]');
test('vertical tabs move focus and activate a different panel with arrow keys', async ({ page }) => {
  await page.goto('/termcn/tabbed-content-demo/');
  const root = panel(page);
  await expect(root.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical');
  await root.getByRole('tab', { name: 'Build output' }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(root.getByRole('tab', { name: 'Checks' })).toBeFocused();
  await expect(root.getByRole('tab', { name: 'Checks' })).toHaveAttribute('aria-selected', 'true');
  await expect(root.getByRole('tabpanel', { name: 'Checks' })).toContainText('layout checks passed');
});
test('the fixture accepts only known local commands and records an unknown command without execution', async ({
  page,
}) => {
  await page.goto('/termcn/embedded-terminal-demo/');
  const root = panel(page),
    field = root.getByRole('textbox', { name: 'Fixture command' });
  await field.fill('ls');
  await field.press('Enter');
  await expect(root.getByRole('log')).toContainText('build-info.txt');
  await field.fill('unknown command');
  await field.press('Enter');
  await expect(root.getByRole('log')).toContainText('Unknown fixture command.');
  await field.fill('clear');
  await field.press('Enter');
  await expect(root.getByRole('log')).toBeEmpty();
});
test('application shell switches its own selected view without changing the URL', async ({ page }) => {
  await page.goto('/termcn/app-shell-demo/');
  const root = panel(page),
    location = page.url();
  await root.getByRole('button', { name: 'Artifacts' }).click();
  await expect(root.getByRole('heading', { name: 'Artifacts', level: 3 })).toBeVisible();
  await expect(root.getByRole('status')).toHaveText('Artifacts selected.');
  expect(page.url()).toBe(location);
});
