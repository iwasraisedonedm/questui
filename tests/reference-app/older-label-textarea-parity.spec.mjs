import { expect, test } from '@playwright/test';
const root = (page, id) => page.locator('#' + id + ' [data-pattern-frame]');
test('Textarea counter tracks the real native character limit', async ({ page }) => {
  const id = 'uiable-textarea-character-count';
  await page.goto('/reference-patterns/#' + id);
  const p = root(page, id),
    input = p.getByRole('textbox', { name: 'Short announcement' });
  await expect(input).toHaveAttribute('maxlength', '80');
  await input.fill('ready');
  await expect(p.locator('[data-count]')).toHaveText('5 / 80');
});
test('explicit Label activates the paired native control and required stays native', async ({ page }) => {
  const id = 'nine-label-demo';
  await page.goto('/reference-patterns/#' + id);
  const p = root(page, id),
    check = p.getByRole('checkbox', { name: 'Include terminal capture' });
  await p.getByText('Include terminal capture').click();
  await expect(check).toBeChecked();
  await expect(root(page, 'uiable-label-required').getByRole('textbox', { name: 'Release owner' })).toHaveAttribute(
    'required',
    '',
  );
});
