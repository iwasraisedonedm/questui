import { expect, test } from '@playwright/test';

test('a named palette renders its own scoped semantic color values', async ({ page }) => {
  await page.goto('/termcn/theme-solarized/');
  const widget = page.locator('[data-termcn-preview] section');
  const bg = await widget.evaluate((node) => getComputedStyle(node).getPropertyValue('--tui-bg').trim());
  expect(bg.toLowerCase()).toBe('#002b36');
  await expect(widget.getByText('[ WAIT ]', { exact: true })).toBeVisible();
  await expect(widget.getByRole('textbox', { name: 'Local example field' })).toHaveValue('snapshot');
});

test('the provider changes one region without changing its sibling', async ({ page }) => {
  await page.goto('/termcn/theme-provider/');
  const sample = page.locator('[data-termcn-preview]');
  await sample.getByRole('combobox', { name: 'Scope palette' }).selectOption('tokyo-night-light');
  await expect(sample.locator('[data-palette]')).toHaveAttribute('data-tui-theme', 'tokyo-night-light');
  await expect(sample.locator('[data-unchanged]')).toHaveAttribute('data-tui-theme', 'tokyo-night-dark');
});

test('theme reader reflects scoped theme changes made by its host', async ({ page }) => {
  await page.goto('/termcn/use-theme/');
  const sample = page.locator('[data-termcn-preview]');
  await sample
    .locator('[data-palette]')
    .evaluate((element) => element.setAttribute('data-tui-theme', 'tokyo-night-light'));
  await expect(sample.getByRole('status')).toHaveText('Active palette: tokyo-night-light.');
});
