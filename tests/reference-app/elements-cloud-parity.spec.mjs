import { expect, test } from '@playwright/test';

test('cloud all has unique service paths and filters to the right symbol', async ({ page }) => {
  await page.goto('/elements/aws-all/');
  const root = page.locator('[data-elements-preview]');
  const paths = await root
    .locator('[data-service-card] path')
    .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('d')));
  expect(paths).toHaveLength(35);
  expect(new Set(paths).size).toBe(35);
  await root.getByRole('searchbox', { name: 'Filter services' }).fill('object storage');
  await expect(root.getByRole('status')).toHaveText('1 service');
  await expect(root.getByText('Amazon S3', { exact: true })).toBeVisible();
  await expect(root.getByText('Amazon EC2', { exact: true })).toBeHidden();
  const symbol = root.locator('[data-service-card]:visible svg');
  const before = await symbol.evaluate((el) => getComputedStyle(el).color);
  await root.getByRole('checkbox', { name: 'Monochrome' }).check();
  expect(await symbol.evaluate((el) => getComputedStyle(el).color)).not.toBe(before);
  await page.goto('/elements/aws-s3/');
  const independent = root.locator('[data-service-symbol] path');
  expect(paths).toContain(await independent.getAttribute('d'));
});

test('security collection has only the intended scope', async ({ page }) => {
  await page.goto('/elements/aws-security/');
  const root = page.locator('[data-elements-preview]');
  await expect(root.locator('[data-service-card]')).toHaveCount(4);
  await expect(root.getByText('Secrets lifecycle')).toBeVisible();
  await expect(root.getByText('Object storage')).toHaveCount(0);
});
