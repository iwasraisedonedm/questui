import { expect, test } from '@playwright/test';
import { readoutBlocks } from '../../packages/blocks/src/readout-catalog.mjs';
import { pageGroups } from '../../templates/publication/catalog.mjs';

test('the atlas and page picker expose the full batch', async ({ page }) => {
  expect(readoutBlocks).toHaveLength(150);
  expect(new Set(readoutBlocks.map((block) => block.subject)).size).toBe(30);
  await page.goto('/blocks/readout-atlas/');
  await expect(page.getByRole('list').locator('a[href^="/blocks/readout-"]')).toHaveCount(150);
  expect(pageGroups.flatMap((group) => group.variants).length).toBeGreaterThanOrEqual(47);
});

test('a comparison keeps both series on one scale with exact values', async ({ page }) => {
  await page.goto('/blocks/readout-latency-compare/');
  const chart = page.locator('figure').filter({ hasText: 'Series comparison / shared scale' });
  await expect(chart).toHaveCount(1);
  await expect(chart.getByText('Linear scale: 0 ms to 159 ms')).toBeVisible();
  await chart.locator('summary').press('Enter');
  await expect(chart.getByRole('table').getByText('Comparison baseline / 10:00')).toBeVisible();
});

test('queue and page anchors work without scripts; disconnected forms and upload never submit', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/blocks/readout-incidents-queue/');
    await page.locator('summary').filter({ hasText: 'Delayed queue' }).press('Enter');
    await expect(page.locator('details[open]').getByText('Owner: On-call lead')).toBeVisible();
    await page.goto('/blocks/readout-account-intake/');
    await expect(page.getByRole('button', { name: 'Continue to host' })).toBeDisabled();
    await expect(page.locator('form')).toHaveCount(0);
    await page.goto('/blocks/readout-ingestion-queue/');
    await expect(page.getByText('File submission is not connected.', { exact: false })).toBeVisible();
    await expect(page.locator('input[type="file"]')).toHaveCount(0);
    await page.goto('/pages/privacy/notice/');
    await page.getByRole('link', { name: '03 / Retention and choices' }).press('Enter');
    await expect(page.locator('#clause-3')).toBeFocused();
  } finally {
    await context.close();
  }
});
