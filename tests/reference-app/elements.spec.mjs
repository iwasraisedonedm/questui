import { test, expect } from '@playwright/test';

test('root catalog has accurate scope and opens the Elements collection', async ({ page }) => {
  await page.goto('/catalog/');
  const card = (title) =>
    page.getByRole('listitem').filter({ has: page.getByRole('heading', { name: title, exact: true }) });
  await expect(card('Promptui')).toContainText('Eight native prompt recipes');
  await expect(card('Chart Gallery')).toContainText('44 chart types and one tooltip pattern');
  await card('Elements').getByRole('link', { name: 'Elements', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Elements', level: 1 })).toBeVisible();
  await expect(page.getByText('360 upstream entries audited', { exact: false })).toBeVisible();
  const filter = page.getByRole('searchbox', { name: 'Filter native recipes' });
  await filter.fill('local-chat');
  await expect(page.locator('tui-elements-filter').getByRole('status')).toHaveText('1 native recipe.');
  await page.getByRole('link', { name: 'Open Local Chat', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Local Chat', level: 1 })).toBeVisible();
});

test('chat submits fixture input as text and makes no model call', async ({ page }) => {
  await page.goto('/elements/local-chat/');
  const sample = page.locator('[data-elements-preview]');
  await sample.getByRole('button', { name: 'Summarize the release' }).click();
  await expect(sample.getByRole('textbox', { name: 'Message' })).toHaveValue('Summarize the release');
  await sample.getByRole('textbox', { name: 'Message' }).fill('<b>Literal</b>');
  await sample.getByRole('button', { name: 'Send locally' }).click();
  await expect(sample.getByRole('listitem').last()).toHaveText('You: <b>Literal</b>');
  await expect(sample.getByRole('status')).toContainText('No model is connected.');
});

test('file intake validates bytes without uploading', async ({ page }) => {
  await page.goto('/elements/file-intake/');
  const sample = page.locator('[data-elements-preview]');
  await sample
    .locator('input[type=file]')
    .setInputFiles({ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('hello') });
  await expect(sample.getByRole('listitem')).toContainText('notes.txt · 5 bytes · ready');
  await expect(sample.getByRole('status')).toContainText('1 file ready locally');
  await sample
    .locator('input[type=file]')
    .setInputFiles({ name: 'large.bin', mimeType: 'application/octet-stream', buffer: Buffer.alloc(5_000_001) });
  await expect(sample.getByRole('listitem')).toContainText('too large');
});

test('theme selection is local and uses native keyboard controls', async ({ page }) => {
  await page.goto('/elements/theme-preview/');
  const sample = page.locator('[data-elements-preview]');
  await sample.getByRole('combobox', { name: 'Preview palette' }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(sample.locator('[data-palette]')).toHaveAttribute('data-tui-theme', 'tokyo-night-light');
  await expect(sample.getByRole('status')).toHaveText('Tokyo Light selected locally.');
});

test('approval records a decision without executing a tool', async ({ page }) => {
  await page.goto('/elements/approval/');
  const sample = page.locator('[data-elements-preview]');
  const button = sample.getByRole('button', { name: 'Reject preview' });
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(sample.getByRole('status')).toHaveText('Rejected locally. No tool was run.');
  await expect(button).toBeDisabled();
  await expect(sample.getByRole('status')).toBeFocused();
});
