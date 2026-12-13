import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('badge exports genuine PNG and JPEG downloads', async ({ page }) => {
  await page.goto('/elements/generate-badge/');
  const root = page.locator('[data-elements-preview]');
  await root.getByRole('textbox', { name: 'Key' }).fill('<release>');
  await expect(root.getByRole('img', { name: '<release>: passing' })).toBeVisible();
  for (const [format, magic] of [
    ['png', '89504e470d0a1a0a'],
    ['jpeg', 'ffd8ff'],
  ]) {
    await root.getByRole('combobox', { name: 'Format' }).selectOption(format);
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      root.getByRole('button', { name: 'Download badge' }).click(),
    ]);
    expect(download.suggestedFilename()).toBe('badge.' + format);
    const data = await readFile(await download.path());
    expect(data.subarray(0, magic.length / 2).toString('hex')).toBe(magic);
  }
});

test('OG route explorer distinguishes loaded, missing and broken images', async ({ page }) => {
  await page.goto('/elements/og-image-explorer/');
  const root = page.locator('[data-elements-preview]');
  await expect(root.getByText('Loaded · 1200 × 630')).toBeVisible();
  await expect(root.getByText('Broken image')).toBeVisible();
  await expect(root.getByText('No image configured')).toBeVisible();
  await root.getByRole('searchbox', { name: 'Filter routes' }).fill('/docs/install');
  await expect(root.getByRole('status')).toHaveText('1 route');
  await expect(root.getByText('Broken image')).toBeHidden();
  await expect(root.getByRole('heading', { name: 'Catalog' })).toBeHidden();
});
