import { expect, test } from '@playwright/test';

const sample = (page) => page.locator('[data-termcn-preview] [data-sample]');

test('TermCN feedback varies actual semantics and styling', async ({ page }) => {
  await page.goto('/termcn/alert-no-border/');
  await expect(sample(page)).toHaveCSS('border-left-width', '0px');
  await page.goto('/termcn/alert-custom/');
  await expect(sample(page)).toHaveCSS('border-left-width', '2px');
  await expect(sample(page)).toContainText('Source notice');
  await page.goto('/termcn/badge-custom-border/');
  await expect(sample(page)).toHaveCSS('border-top-style', 'dashed');
  await expect(sample(page)).toHaveText('Unverified');
  await page.goto('/termcn/banner-error/');
  await expect(sample(page)).toContainText('Connection unavailable');
  await page.goto('/termcn/banner-success/');
  await expect(sample(page)).toContainText('Report prepared');
});
