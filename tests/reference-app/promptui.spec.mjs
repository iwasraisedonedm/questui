import { expect, test } from '@playwright/test';
const open = async (page, slug) => {
  await page.goto('/promptui/' + slug + '/');
  return page.locator('[data-promptui-preview]');
};

test('number prompt rejects invalid values and accepts a finite decimal', async ({ page }) => {
  const root = await open(page, 'prompt'),
    input = root.getByLabel('Number', { exact: true });
  await input.fill('0x10');
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await root.getByRole('button', { name: 'Accept' }).click();
  await expect(input).toBeFocused();
  await input.fill('-2.5e2');
  await input.press('Enter');
  await expect(root.getByRole('status')).toHaveText('Accepted: -2.5e2');
});

test('styled validation respects bounds; default prompt restores its initial value', async ({ page }) => {
  const custom = await open(page, 'custom-prompt'),
    spice = custom.getByLabel('Spice level');
  await spice.fill('11');
  await expect(custom.getByRole('status')).toHaveText('Choose a number from 0 through 10.');
  await spice.fill('6');
  await expect(spice).toHaveAttribute('aria-invalid', 'false');
  const defaults = await open(page, 'prompt-default'),
    field = defaults.getByLabel('Workspace name');
  await expect(field).toHaveValue('west-relay');
  await field.fill('east');
  await defaults.getByRole('button', { name: 'Reset' }).click();
  await expect(field).toHaveValue('west-relay');
  await expect(field).not.toHaveAttribute('aria-invalid', 'true');
});

test('masked sample clears without echo, URL submission, or storage', async ({ page }) => {
  const root = await open(page, 'prompt-password'),
    field = root.getByLabel('Sample passphrase');
  const url = page.url();
  await expect(field).toHaveAttribute('type', 'password');
  await field.fill('fixture-only-940');
  await root.getByRole('button', { name: 'Accept' }).click();
  await expect(field).toHaveValue('');
  await expect(root.getByRole('status')).toContainText('accepted and cleared');
  await expect(root).not.toContainText('fixture-only-940');
  expect(page.url()).toBe(url);
});

test('confirmation starts on keep, Escape restores focus, and clearing is reversible', async ({ page }) => {
  const root = await open(page, 'confirm'),
    trigger = root.getByRole('button', { name: 'Review clear request' });
  await trigger.click();
  const modal = root.getByRole('dialog', { name: 'Clear local draft?' });
  await expect(modal.getByRole('button', { name: 'Keep draft' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await trigger.click();
  await modal.getByRole('button', { name: 'Clear draft', exact: true }).click();
  await expect(root.locator('[data-draft]')).toBeHidden();
  const restore = root.getByRole('button', { name: 'Restore draft' });
  await expect(restore).toBeFocused();
  await restore.press('Enter');
  await expect(root.locator('[data-draft]')).toBeVisible();
});

test('day selection and pepper detail, paging, filtering, and empty state work', async ({ page }) => {
  const days = await open(page, 'select');
  await days.getByLabel('Day', { exact: true }).selectOption('Friday');
  await days.getByRole('button', { name: 'Choose day' }).click();
  await expect(days.getByRole('status')).toHaveText('Chosen: Friday');
  const peppers = await open(page, 'custom-select');
  await peppers.getByRole('button', { name: 'Next page' }).click();
  await expect(peppers.locator('[data-page]')).toHaveText('Page 2 of 3');
  await expect(peppers.getByRole('radio')).toHaveCount(4);
  await peppers.getByRole('searchbox', { name: 'Find pepper' }).fill('jalapeno');
  await expect(peppers.getByRole('radio', { name: 'Jalapeño' })).toBeChecked();
  await expect(peppers.locator('[data-detail-heat]')).toHaveText('3,500 SHU');
  await peppers.getByRole('button', { name: 'Choose pepper' }).click();
  await expect(peppers.getByRole('status')).toHaveText('Chosen: Jalapeño.');
  await peppers.getByRole('searchbox', { name: 'Find pepper' }).fill('zzzz');
  await expect(peppers.getByText('No matching peppers.')).toBeVisible();
  await expect(peppers.getByRole('button', { name: 'Choose pepper' })).toBeDisabled();
});

test('select-or-add inserts real local options and rejects case duplicates', async ({ page }) => {
  const root = await open(page, 'select-add');
  const other = root.getByText('Other editor', { exact: true });
  await other.click();
  await root.getByLabel('New editor').fill('Nova');
  await root.getByRole('button', { name: 'Add to list' }).click();
  const select = root.getByLabel('Text editor');
  await expect(select).toHaveValue('Nova');
  await expect(select).toBeFocused();
  await other.click();
  await root.getByLabel('New editor').fill('nova');
  await root.getByRole('button', { name: 'Add to list' }).click();
  await expect(select.getByRole('option', { name: /^nova$/i })).toHaveCount(1);
  await root.getByRole('button', { name: 'Choose editor' }).click();
  await expect(root.getByRole('status')).toHaveText('Chosen: Nova.');
});

test.describe('without script', () => {
  test.use({ javaScriptEnabled: false });
  test('masked local input cannot submit without its handler', async ({ page }) => {
    const root = await open(page, 'prompt-password');
    await expect(root.getByLabel('Sample passphrase')).toBeDisabled();
    await expect(root.getByRole('button', { name: 'Accept' })).toBeDisabled();
  });
});
