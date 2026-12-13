import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const w = (page) => page.locator('[data-elements-preview]');
test('real document supports cover, pairs, continuous, fit and navigation', async ({ page }) => {
  await page.goto('/elements/document-preview/');
  const root = w(page);
  await expect(root.getByRole('status')).toHaveText('Loaded 5 local PDF pages.');
  await root.getByRole('combobox', { name: 'View' }).selectOption('book');
  await expect(root.locator('[data-pdf-page]')).toHaveCount(1);
  await root.getByRole('button', { name: 'Next' }).click();
  await expect(root.locator('[data-pdf-page]')).toHaveCount(2);
  await root.getByRole('spinbutton', { name: 'Page', exact: true }).fill('5');
  await root.getByRole('spinbutton', { name: 'Page', exact: true }).press('Tab');
  await expect(root.locator('[data-pdf-page]')).toHaveCount(2);
  await expect(root.locator('[data-pdf-page="5"]')).toBeVisible();
  await root.getByRole('combobox', { name: 'View' }).selectOption('scroll');
  await expect(root.locator('[data-pdf-page]')).toHaveCount(5);
});
test('search, rotated PNG, exact range export, and PDF re-upload', async ({ page }) => {
  await page.goto('/elements/pdf-utils/');
  const root = w(page);
  await root.getByRole('searchbox', { name: 'Find text' }).fill('Inspector alpha');
  await expect(root.getByRole('status')).toHaveText('2 matching pages.');
  await root.getByRole('button', { name: 'Page 4', exact: true }).click();
  await expect(root.locator('[data-info]')).toContainText('90° rotation');
  await root.getByRole('button', { name: 'Show page thumbnails' }).click();
  await expect(root.getByRole('group', { name: 'Page thumbnails' }).getByRole('button')).toHaveCount(5);
  const png = page.waitForEvent('download');
  await root.getByRole('button', { name: 'Capture page PNG' }).click();
  const pngBytes = await readFile(await (await png).path());
  expect(pngBytes.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
  expect(pngBytes.readUInt32BE(16)).toBe(280);
  expect(pngBytes.readUInt32BE(20)).toBe(360);
  await root.getByRole('spinbutton', { name: 'First page' }).fill('2');
  await root.getByRole('spinbutton', { name: 'Last page' }).fill('4');
  const download = page.waitForEvent('download');
  await root.getByRole('button', { name: 'Export PDF range' }).click();
  const bytes = await readFile(await (await download).path());
  expect(bytes.subarray(0, 5).toString()).toBe('%PDF-');
  expect(bytes.toString().match(/\/Type \/Page\b/g)).toHaveLength(3);
  await root
    .getByLabel('Local PDF file')
    .setInputFiles({ name: 'extracted.pdf', mimeType: 'application/pdf', buffer: bytes });
  await expect(root.getByRole('status')).toHaveText('Loaded 3 local PDF pages.');
  await expect(root.locator('[data-extracted]')).toContainText('Selection review');
  await root
    .getByLabel('Local PDF file')
    .setInputFiles({ name: 'bad.pdf', mimeType: 'application/pdf', buffer: Buffer.from('Not a PDF') });
  await expect(root.locator('[data-workspace]')).toBeHidden();
});
