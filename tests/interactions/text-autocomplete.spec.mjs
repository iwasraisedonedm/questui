import { expect, test } from '@playwright/test';

test('grouped suggestions remain a freely editable form field', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const pattern = page.locator('#nine-autocomplete-groupped-demo');
  const field = pattern.getByRole('combobox', { name: 'Find a technology' });
  await field.fill('node');
  await expect(pattern.getByRole('group', { name: 'Runtime' })).toBeVisible();
  await expect(pattern.getByRole('group', { name: 'Frontend' })).toHaveCount(0);
  await field.press('ArrowDown');
  await expect(pattern.getByRole('option', { name: 'Node.js' })).toHaveAttribute('aria-selected', 'true');
  await field.press('Enter');
  await expect(field).toHaveValue('Node.js');
  await field.fill('host-owned query');
  await expect(pattern.getByText('No technologies match.')).toBeVisible();
  await field.press('Escape');
  await expect(field).toHaveValue('host-owned query');
});

test('inline completion is offered but not silently accepted', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const field = page.locator('#nine-autocomplete-inline-demo').getByRole('combobox');
  await field.pressSequentially('fea');
  await expect(field).toHaveValue('feature');
  expect(await field.evaluate((input) => [input.selectionStart, input.selectionEnd])).toEqual([3, 7]);
  await field.press('Tab');
  await expect(field).toHaveValue('fea');
  await field.fill('');
  await field.pressSequentially('fea');
  await field.press('ArrowRight');
  await expect(field).toHaveValue('feature');
  await expect(field).toHaveAttribute('aria-expanded', 'false');
});

test('result caps and fuzzy descriptions match the actual filtered data', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const limited = page.locator('#nine-autocomplete-limit-results-demo');
  const field = limited.getByRole('combobox');
  await field.fill('component');
  await expect(limited.getByRole('option')).toHaveCount(8);
  await expect(limited.locator('[data-suggest-more]')).toHaveText(/^2 more results\./);
  const fuzzy = page.locator('#nine-autocomplete-fuzzy-matcher-demo');
  const query = fuzzy.getByRole('combobox');
  await query.fill('kbs');
  await expect(fuzzy.getByRole('option', { name: /Keyboard shortcuts/ })).toBeVisible();
  await query.fill('shared borders');
  await expect(fuzzy.getByRole('option', { name: /Terminal frames/ }).locator('mark')).toHaveText('shared borders');
});
