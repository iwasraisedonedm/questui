import { expect, test } from '@playwright/test';
import { studioBlocks } from '../../packages/blocks/src/studio-catalog.mjs';

test('the Studio atlas lists every unique installable layout', async ({ page }) => {
  await page.goto('/blocks/studio-atlas/');
  const directory = page.locator('#studio-directory');
  expect(studioBlocks).toHaveLength(100);
  expect(new Set(studioBlocks.map((block) => block.slug)).size).toBe(studioBlocks.length);
  await expect(directory.locator('a[href^="/blocks/studio-"]')).toHaveCount(studioBlocks.length);
});

test('Studio forms stay disconnected and the record filter works locally', async ({ page }) => {
  await page.goto('/blocks/studio-contact-brief/');
  const form = page.locator('[data-studio-layout]');
  await expect(form.getByRole('button', { name: 'Send request' })).toBeDisabled();
  await expect(form.locator('form')).toHaveCount(0);
  await page.goto('/blocks/studio-table-filtered/');
  const table = page.locator('[data-studio-layout]');
  await expect(table.getByRole('cell', { name: '0', exact: true })).toBeVisible();
  await table.getByRole('searchbox', { name: 'Filter rows' }).fill('Verification');
  await expect(table.getByRole('status')).toContainText('1 of 4');
  await expect(table.getByRole('cell', { name: 'Verification record' })).toBeVisible();
});

test('native Studio disclosures remain usable without scripts', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/blocks/studio-faq-rail/');
    const summary = page.locator('summary').filter({ hasText: 'Where does a review start?' });
    await summary.press('Enter');
    await expect(page.getByText('Start with a valid source record', { exact: false })).toBeVisible();
    await page.goto('/blocks/studio-product-quick-inspect/');
    await page.locator('summary').filter({ hasText: 'Inspect Relay Field Notes' }).press('Enter');
    await expect(page.getByText('RELAY-024', { exact: false })).toBeVisible();
  } finally {
    await context.close();
  }
});
