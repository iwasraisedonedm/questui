import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/termcn/' + id + '/');
  return page.locator('[data-termcn-preview]');
};
test('mixed checkbox changes all native members without losing its state', async ({ page }) => {
  const root = await render(page, 'checkbox-demo');
  const all = root.getByRole('checkbox', { name: 'All report sections' });
  await expect(all).toBeChecked({ indeterminate: true });
  await all.focus();
  await all.press('Space');
  await expect(root.getByRole('checkbox', { name: 'Include keyboard results' })).toBeChecked();
  await expect(all).toBeChecked();
});
test('radio selection moves with arrow keys without losing focus', async ({ page }) => {
  const root = await render(page, 'radio-group-demo');
  const local = root.getByRole('radio', { name: 'Local' });
  await local.check();
  await local.press('ArrowRight');
  await expect(root.getByRole('radio', { name: 'Review' })).toBeChecked();
  await expect(root.getByRole('radio', { name: 'Review' })).toBeFocused();
});
test('preview switch updates a visible local result', async ({ page }) => {
  const root = await render(page, 'toggle-demo');
  const control = root.getByRole('switch', { name: 'Show contrast guides' });
  await expect(control).toBeChecked();
  await control.focus();
  await control.press('Space');
  await expect(root.getByText('Guides hidden for this specimen.')).toBeVisible();
});
test('progress maintains its exact native value and meaningful label', async ({ page }) => {
  const root = await render(page, 'progress-bar-demo');
  await expect(root.getByRole('progressbar', { name: 'Rendering fixtures' })).toHaveAttribute('value', '62');
});
