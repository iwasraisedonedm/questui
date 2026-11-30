import { expect, test } from '@playwright/test';
import { journeyBlocks } from '../../packages/blocks/src/journey-catalog.mjs';

test('the atlas provides five installable stages for every journey', async ({ page }) => {
  const families = new Set(journeyBlocks.map((block) => block.id));
  expect(families.size).toBe(30);
  expect(journeyBlocks).toHaveLength(150);
  await page.goto('/blocks/journey-atlas/');
  await expect(page.locator('.journey-groups a[href^="/blocks/journey-"]')).toHaveCount(150);
});

test('keyboard navigation traverses the journey while the preview stays disconnected', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/blocks/journey-consultation-choose/');
    await page.getByRole('link', { name: 'Choose Fit call' }).press('Enter');
    await expect(page).toHaveURL(/consultation-request/);
    await expect(page.getByRole('button', { name: 'Send request' })).toBeDisabled();
    await expect(page.locator('form')).toHaveCount(0);
    await expect(page.getByLabel('Problem to solve')).toHaveAccessibleDescription(/recent example/);
    await page.goto('/blocks/journey-consultation-track/');
    await expect(page.getByRole('progressbar')).toHaveAttribute('value', '1');
    await expect(page.locator('[aria-current=step]')).toHaveCount(1);
    await page.getByRole('link', { name: 'Check project fit' }).press('Enter');
    await expect(page).toHaveURL(/consultation-review/);
    await expect(page.getByText('Not supplied', { exact: true })).toBeVisible();
    await page.getByRole('link', { name: 'Change Expected outcome' }).press('Enter');
    await expect(page).toHaveURL(/consultation-request/);
  } finally {
    await context.close();
  }
});

test('the service pages keep real booking and scope destinations', async ({ page }) => {
  await page.goto('/pages/services/decision-desk/');
  await expect(page.getByRole('link', { name: 'Choose Workflow mapping' })).toHaveAttribute(
    'href',
    '/pages/book/agenda/',
  );
  await page.goto('/pages/services/delivery-runway/');
  await expect(page.getByRole('progressbar', { name: 'Delivery stages completion' })).toHaveAttribute('value', '0');
  await expect(page.getByRole('link', { name: 'Discuss the scope' })).toHaveAttribute('href', '/pages/book/agenda/');
});
