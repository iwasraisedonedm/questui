import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/reference-patterns/#' + id);
  return page.locator('#' + id + ' [data-pattern-frame]');
};
test('creatable choice submits a stable prefixed native value', async ({ page }) => {
  const root = await render(page, 'nine-combobox-creatable-demo');
  const field = root.getByRole('combobox', { name: 'Draft project tags' });
  await field.fill('Local schedule');
  await root.getByRole('option', { name: /Create/ }).click();
  const dialog = root.getByRole('dialog', { name: 'Create a new label' });
  await expect(dialog.getByRole('textbox', { name: 'Label name' })).toHaveValue('Local schedule');
  await dialog.getByRole('button', { name: 'Add label' }).click();
  const native = root.locator('select[multiple]');
  expect(await native.evaluate((node) => Array.from(node.selectedOptions, (option) => option.value))).toEqual([
    '1',
    'new:Local schedule',
  ]);
});
test('timeline disclosures can remain independently expanded', async ({ page }) => {
  const root = await render(page, 'uiable-timeline-collapsible');
  const first = root.locator('details').nth(0),
    second = root.locator('details').nth(1);
  await expect(first).toHaveAttribute('open', '');
  await second.locator('summary').click();
  await expect(first).toHaveAttribute('open', '');
  await expect(second).toHaveAttribute('open', '');
});
test('native retry button submits its own action to the local form', async ({ page }) => {
  const root = await render(page, 'uiable-timeline-status');
  await root.getByRole('button', { name: 'Retry local screenshot' }).click();
  await expect(root.getByRole('status')).toHaveText('Local screenshot retry succeeded. Nothing uploaded.');
});
