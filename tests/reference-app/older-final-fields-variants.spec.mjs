import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/reference-patterns/#' + id);
  return page.locator('#' + id + ' [data-pattern-frame]');
};
test('natural phrases resolve against the deterministic fixture reference date', async ({ page }) => {
  const root = await render(page, 'uiable-date-picker-natural-language');
  await root.getByRole('textbox', { name: 'Describe a date' }).fill('tomorrow');
  await expect(root.locator('[data-calendar-value]')).toHaveValue('2026-12-13');
  await expect(root.getByRole('status')).toHaveText(/Interpreted date:/);
});
test('range detects reversed dates and preserves the native fields', async ({ page }) => {
  const root = await render(page, 'uiable-date-picker-range');
  await root.getByLabel('End date').fill('2026-12-09');
  await expect(root.getByRole('status')).toHaveText('End must not precede start.');
  await root.getByLabel('End date').fill('2026-12-12');
  await expect(root.getByRole('status')).toHaveText('');
});
test('one-time-code specimen validates and reads six local digits', async ({ page }) => {
  const root = await render(page, 'uiable-field-one-time-password-form');
  const input = root.getByLabel('Six-digit example code');
  await input.fill('774123');
  await root.getByRole('button', { name: 'Check example code' }).click();
  await expect(root.getByRole('status').filter({ hasText: '6 digits' })).toHaveText(
    'Local code shape accepted (6 digits). Nothing sent.',
  );
});
