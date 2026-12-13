import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/reference-patterns/#' + id);
  return page.locator('#' + id + ' [data-pattern-frame]');
};
test('checkbox row status tracks actually checked choices', async ({ page }) => {
  const root = await render(page, 'uiable-item-checkbox');
  await root.getByRole('checkbox', { name: 'Review content' }).check();
  await root.getByRole('checkbox', { name: 'Review layout' }).check();
  await expect(root.getByRole('status')).toHaveText('2 of 3 tasks selected.');
  await root.getByRole('checkbox', { name: 'Review content' }).uncheck();
  await expect(root.getByRole('status')).toHaveText('1 of 3 tasks selected.');
});
test('row-controlled selection is independent and has real form values', async ({ page }) => {
  const root = await render(page, 'uiable-item-dropdown');
  const report = root.getByRole('combobox', { name: 'Report cadence' }),
    digest = root.getByRole('combobox', { name: 'Digest cadence' });
  await report.selectOption('off');
  await expect(report).toHaveValue('off');
  await expect(digest).toHaveValue('monthly');
});
test('switch row changes with keyboard and keeps its description', async ({ page }) => {
  const root = await render(page, 'uiable-item-switch');
  const toggle = root.getByRole('switch', { name: 'Display grid' });
  await expect(toggle).toBeChecked();
  await toggle.focus();
  await toggle.press('Space');
  await expect(toggle).not.toBeChecked();
  await expect(toggle).toHaveAccessibleDescription('Adds alignment guides to this fixture.');
});
