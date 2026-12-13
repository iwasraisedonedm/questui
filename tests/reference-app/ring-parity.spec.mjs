import { expect, test } from '@playwright/test';
const w = (page) => page.locator('[data-chart-gallery-preview]');
test('individual goals update center and remaining amount on keyboard selection', async ({ page }) => {
  await page.goto('/chart-gallery/ring-center-custom/');
  const root = w(page),
    search = root.getByRole('button', { name: /Search/ });
  await search.focus();
  await page.keyboard.press('Enter');
  await expect(root.locator('[data-summary]')).toHaveText('86%');
  await expect(root.getByRole('status')).toContainText('Search: 112 of 130 (86%); 18 remaining.');
  await root.getByRole('button', { name: 'Clear ring focus' }).click();
  await expect(root.getByRole('status')).toHaveText('Total: 443.');
});
test('half sweep has three rulers, distinct names, and five actual rings', async ({ page }) => {
  await page.goto('/chart-gallery/ring-semicircle/');
  const root = w(page);
  await expect(root.locator('[data-spoke]')).toHaveCount(3);
  await expect(root.locator('[data-ring]')).toHaveCount(5);
  const ys = await root.locator('[data-ring] text').evaluateAll((ns) => ns.map((e) => e.getAttribute('y')));
  expect(new Set(ys).size).toBe(5);
});
