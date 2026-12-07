import { expect, test } from '@playwright/test';
import { textualWidgets } from '../../packages/blocks/src/textual/catalog.mjs';

test('every Textual widget advertises a runnable preview, screenshot, and install source', async ({ page, request }) => {
  const response = await request.get('/ui-catalog.json');
  expect(response.ok()).toBeTruthy();
  const { directories } = await response.json();
  const catalog = directories.find(({ id }) => id === 'textual');
  expect(catalog.count).toBe(37);
  expect(catalog.copyCount).toBe(37);
  expect(catalog.screenshotCount).toBe(37);
  const records = catalog.sections.flatMap(({ families }) => families.flatMap(({ items }) => items));
  expect(records.map(({ id }) => id).sort()).toEqual(textualWidgets.map(({ slug }) => slug).sort());

  await page.goto('/catalog/textual/');
  await expect(page.getByRole('heading', { name: 'Textual widgets', level: 1 })).toBeVisible();
  await page.getByRole('link', { name: 'ContentSwitcher', exact: true }).click();
  const preview = page.locator('[data-textual-preview]');
  await preview.getByRole('combobox').selectOption('inspect');
  await expect(preview.getByText('Latest capture:', { exact: false })).toBeVisible();
  await expect(preview.getByText('Two captures', { exact: false })).toBeHidden();
  await page.getByText('Copy code', { exact: false }).click();
  await expect(page.getByRole('button', { name: 'Copy main Astro file' })).toBeVisible();
});

test('Textual tabs and toast are usable from the keyboard', async ({ page }) => {
  await page.goto('/textual/tabs/');
  const queue = page.getByRole('tab', { name: 'Queue' });
  await queue.focus();
  await queue.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Complete' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toContainText('14:36 UTC');

  await page.goto('/textual/toast/');
  const dismiss = page.getByRole('button', { name: 'Dismiss notification' });
  await dismiss.focus();
  await dismiss.press('Enter');
  const confirm = page.getByRole('button', { name: 'Confirm archive save' });
  await expect(confirm).toBeFocused();
  await confirm.press('Enter');
  await expect(page.getByText('Manifest saved', { exact: true })).toBeVisible();
});
