import { expect, test } from '@playwright/test';
const panel = (page) => page.locator('[data-elements-preview]');
test('text unit view uses actual editable content and distinguishes estimates from model tokens', async ({ page }) => {
  await page.goto('/elements/token-viewer/');
  const p = panel(page);
  await p.getByLabel('Sample text').fill('one, two.');
  await expect(p.getByRole('status')).toContainText('4 estimated text units');
  await expect(p.getByRole('list', { name: 'Visible text units' }).getByRole('listitem')).toHaveCount(4);
});
test('schema viewer separates required fields from ordinary properties', async ({ page }) => {
  await page.goto('/elements/schema-viewer/');
  const p = panel(page);
  await expect(p.getByText('asset (required) {object}')).toBeVisible();
  await p.getByLabel('Local schema').fill('{ not json }');
  await p.getByRole('button', { name: 'Parse local input' }).click();
  await expect(p.getByRole('status')).toHaveText('Input is not valid JSON.');
});
test('cache counts and simulated rate limits use independent actual state', async ({ page }) => {
  await page.goto('/elements/upstash-cache-badge/');
  const p = panel(page);
  await p.getByRole('button', { name: 'Record local hit' }).click();
  await p.getByRole('button', { name: 'Record local miss' }).click();
  await expect(p.getByRole('status')).toHaveText('1 hit, 1 miss. 50% fixture hit ratio.');
  await page.goto('/elements/upstash-ratelimit/');
  for (let i = 0; i < 5; i++) await p.getByRole('button', { name: 'Use one fixture token' }).click();
  await expect(p.getByRole('progressbar')).toHaveAttribute('value', '0');
  await expect(p.getByRole('status')).toContainText('Fixture limit reached.');
});
