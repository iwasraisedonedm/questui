import { expect, test } from '@playwright/test';
const p = (page, id) => page.locator('#' + id + ' [data-pattern-frame]');
test('controlled demo code updates the actual field and rendered mirror', async ({ page }) => {
  const id = 'uiable-input-otp-controlled';
  await page.goto('/reference-patterns/#' + id);
  const root = p(page, id),
    field = root.getByRole('textbox', { name: 'Mirror a controlled code' });
  await root.getByRole('button', { name: 'Set sample code' }).click();
  await expect(field).toHaveValue('314159');
  await expect(root.locator('[data-otp-cell]').first()).toHaveText('3');
  await expect(root.getByRole('status')).toHaveText('6 of 6 typed.');
});
test('synthetic confirmation can be submitted locally without server data', async ({ page }) => {
  const id = 'uiable-input-otp-form';
  await page.goto('/reference-patterns/#' + id);
  const root = p(page, id),
    field = root.getByRole('textbox', { name: 'Fixture confirmation code' });
  await field.fill('123456');
  await root.getByRole('button', { name: 'Check code locally' }).click();
  await expect(root.getByRole('status')).toHaveText('Local fixture confirmed.');
});
test('invalid form field error is included in its accessible description', async ({ page }) => {
  const id = 'nine-input-error-demo';
  await page.goto('/reference-patterns/#' + id);
  const root = p(page, id),
    field = root.getByRole('textbox', { name: 'Workspace slug' });
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(field).toHaveAccessibleDescription(/Lowercase letters.*Enter a valid value/);
});
