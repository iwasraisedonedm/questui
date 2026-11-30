import { expect, test } from '@playwright/test';
import { pageVariants } from '../../templates/publication/catalog.mjs';

test('all publication layouts have a usable 320px rendering', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  for (const variant of pageVariants) {
    await page.goto(variant.preview);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('[data-publication]')).toHaveAttribute('data-layout', variant.variant);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), variant.preview).toBeLessThanOrEqual(320);
  }
});

test('journal layout changes preserve the selected story', async ({ page }) => {
  await page.goto('/pages/blog/featured/');
  await page.getByRole('link', { name: 'Linework with purpose', exact: true }).press('Enter');
  await expect(page.getByRole('heading', { name: 'Linework with purpose', level: 1 })).toBeVisible();
  await page.getByRole('link', { name: 'Reference view' }).press('Enter');
  await expect(page).toHaveURL(/\/article\/reference\/linework-with-purpose\/$/);
  await expect(page.getByRole('heading', { name: 'Linework with purpose', level: 1 })).toBeVisible();
});

test('FAQ and legal anchors work without scripts; contact preview cannot submit', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/pages/faq/ledger/');
    await page.locator('summary').filter({ hasText: 'Where do we start?' }).press('Enter');
    await expect(page.getByText('Start with one workflow', { exact: false })).toBeVisible();
    await page.goto('/pages/terms/agreement/');
    await page.getByRole('link', { name: '03 / Responsibilities' }).press('Enter');
    await expect(page.locator('#clause-3')).toBeFocused();
    await page.goto('/pages/contact/dispatch/');
    await expect(page.getByRole('button', { name: 'Send message' })).toBeDisabled();
    await expect(page.locator('form')).toHaveCount(0);
  } finally {
    await context.close();
  }
});
