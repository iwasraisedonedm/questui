import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/reference-patterns/#' + id);
  return page.locator('#' + id + ' [data-pattern-frame]');
};
test('closing the nested dialog returns focus to its own opener', async ({ page }) => {
  const root = await render(page, 'dialog-nested');
  const outer = root.getByRole('dialog', { name: 'Outer review dialog' });
  await root.getByRole('button', { name: 'Open review dialog' }).click();
  const innerOpener = outer.getByRole('button', { name: 'Open fixture notes' });
  await innerOpener.click();
  const inner = root.getByRole('dialog', { name: 'Nested fixture notes' });
  await expect(inner).toBeVisible();
  await inner.getByRole('button', { name: 'Close dialog' }).click();
  await expect(outer).toBeVisible();
  await expect(innerOpener).toBeFocused();
});
test('exclusive disclosure does not leave both alternatives open', async ({ page }) => {
  const root = await render(page, 'accordion-exclusive');
  const alternatives = root.locator('details');
  await expect(alternatives.first()).toHaveAttribute('open', '');
  await alternatives.last().locator('summary').click();
  await expect(alternatives.first()).not.toHaveAttribute('open', '');
  await expect(alternatives.last()).toHaveAttribute('open', '');
});
test('keyboard resizing affects the nested pane independently', async ({ page }) => {
  const root = await render(page, 'panes-nested');
  const outside = root.getByRole('slider', { name: 'Resize outer explorer' });
  const inside = root.getByRole('slider', { name: 'Resize inner editor' });
  await expect(root.getByText('Inspector', { exact: true })).toBeVisible();
  await expect(inside.locator('xpath=ancestor::*[@data-pane-axis][1]')).toHaveAttribute('data-pane-axis', 'block');
  await inside.focus();
  await inside.press('ArrowRight');
  await expect(inside).toHaveValue('51');
  await expect(outside).toHaveValue('50');
});
