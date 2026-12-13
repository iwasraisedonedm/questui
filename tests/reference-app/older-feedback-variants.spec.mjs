import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/reference-patterns/#' + id);
  return page.locator('#' + id + ' [data-pattern-frame]');
};
test('toast action calls its local undo and dismisses the notice', async ({ page }) => {
  const root = await render(page, 'nine-toast-action-demo');
  await root.getByRole('button', { name: 'Archive local fixture' }).click();
  await expect(root.locator('[data-result]')).toHaveText('Local fixture archived.');
  await root.getByRole('button', { name: 'Undo local archive' }).click();
  await expect(root.locator('[data-result]')).toHaveText('Local fixture restored.');
  await expect(root.getByRole('button', { name: 'Dismiss notification' })).toBeHidden();
});
test('promise toast uses the real asynchronous failure result', async ({ page }) => {
  const root = await render(page, 'nine-sonner-promise-demo');
  await root.getByRole('checkbox', { name: 'Simulate failed fixture' }).check();
  await root.getByRole('button', { name: 'Run local verification' }).click();
  const message = root.locator('[data-toast-message]');
  await expect(message).toHaveText('Checking fixture state…');
  await expect(message).toHaveText('Local fixture did not pass.');
});
test('async suggest ignores stale results as the typed query changes', async ({ page }) => {
  const root = await render(page, 'nine-autocomplete-async-demo');
  const input = root.getByRole('combobox', { name: 'Find local locations' });
  await input.fill('Se');
  await expect(root.getByText('Searching…')).toBeVisible();
  await input.fill('Paris');
  await expect(root.getByRole('option')).toHaveCount(1);
  await expect(root.getByRole('option', { name: /Paris/ })).toBeVisible();
  await expect(root.getByRole('option', { name: /Seattle/ })).toBeHidden();
});
test('large matching set exposes positions in a bounded render window', async ({ page }) => {
  const root = await render(page, 'nine-autocomplete-virtualized-demo');
  const input = root.getByRole('combobox', { name: 'Find a retained fixture' });
  await input.fill('Fixture');
  const rows = root.getByRole('option');
  await expect(rows.first()).toHaveAttribute('aria-setsize', '220');
  expect(await rows.count()).toBeLessThan(50);
  await input.press('ArrowDown');
  await expect(input).toBeFocused();
  const active = await input.getAttribute('aria-activedescendant');
  expect(active).toBeTruthy();
  await expect(root.locator('[id="' + active + '"]')).toHaveAttribute('aria-posinset', '1');
});
