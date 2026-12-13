import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/termcn/' + id + '/');
  return page.locator('[data-termcn-preview]');
};
test('right drawer opens as an actual modal and restores focus', async ({ page }) => {
  const root = await render(page, 'drawer-demo');
  const trigger = root.getByRole('button', { name: 'Open fixture details' });
  await trigger.click();
  const dialog = root.getByRole('dialog', { name: 'Fixture details' });
  await expect(dialog).toBeVisible();
  const box = await dialog.boundingBox();
  expect(box).not.toBeNull();
  expect(Math.round(box.x + box.width)).toBe(await page.evaluate(() => innerWidth));
  await dialog.getByRole('button', { name: 'Close details' }).click();
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});
test('search filters whole local list and reports no matches accurately', async ({ page }) => {
  const root = await render(page, 'search-input-demo');
  const box = root.getByRole('searchbox', { name: 'Search fixtures' });
  await box.fill('Chart');
  await expect(root.getByRole('listitem')).toHaveCount(1);
  await expect(root.getByRole('listitem')).toHaveText('Chart capture');
  await box.fill('zzzz');
  await expect(root.getByRole('status')).toHaveText('0 matching samples.');
});
test('directory fixture disclosure reveals defined children, not a filesystem', async ({ page }) => {
  const root = await render(page, 'directory-tree-demo');
  await expect(root.getByText('manifest.json')).toBeHidden();
  await root.getByText('coverage/', { exact: true }).click();
  await expect(root.getByText('manifest.json')).toBeVisible();
});
