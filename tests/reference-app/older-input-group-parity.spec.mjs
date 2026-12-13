import { expect, test } from '@playwright/test';
const part = (page, id) => page.locator('#' + id + ' [data-pattern-frame]');
test('two submit buttons produce different local actions with the same field value', async ({ page }) => {
  const id = 'uiable-input-group-with-buttons';
  await page.goto('/reference-patterns/#' + id);
  const root = part(page, id);
  await root.getByRole('textbox', { name: 'Artifact label' }).fill('Sample package');
  await root.getByRole('button', { name: 'Preview', exact: true }).click();
  await expect(root.getByRole('status')).toHaveText('Local preview: Sample package');
  await root.getByRole('button', { name: 'Save draft' }).click();
  await expect(root.getByRole('status')).toHaveText('Saved local draft: Sample package');
});
test('the local note composer appends a text-only entry and clears its field', async ({ page }) => {
  const id = 'uiable-input-group-chat-message';
  await page.goto('/reference-patterns/#' + id);
  const root = part(page, id),
    field = root.getByRole('textbox', { name: 'Message text' });
  await field.fill('Ready for review.');
  await root.getByRole('button', { name: 'Add local message' }).click();
  await expect(root.getByRole('listitem')).toHaveText('Ready for review.');
  await expect(field).toHaveValue('');
});
test('keyboard help opens associated native field metadata', async ({ page }) => {
  const id = 'uiable-input-group-with-tooltip';
  await page.goto('/reference-patterns/#' + id);
  const root = part(page, id),
    trigger = root.getByRole('button', { name: 'Field help' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(root.getByRole('textbox', { name: 'Review target' })).toHaveAccessibleDescription(/local queue/);
});
test('the key tooltip is tied to its own field, and Escape closes it', async ({ page }) => {
  const id = 'uiable-input-group-tooltip';
  await page.goto('/reference-patterns/#' + id);
  const root = part(page, id),
    button = root.getByRole('button', { name: 'Artifact key help' });
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(root.getByRole('tooltip')).toContainText('local manifest');
  await page.keyboard.press('Escape');
  await expect(root.getByRole('tooltip')).toBeHidden();
  await expect(button).toBeFocused();
});
