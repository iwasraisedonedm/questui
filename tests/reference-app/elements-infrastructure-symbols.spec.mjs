import { expect, test } from '@playwright/test';
test('infrastructure and tooling indexes filter by name and render real monochrome symbols', async ({ page }) => {
  const samples = [
    ['cloud-infrastructure', 'edge network', 'cloudflare-logo'],
    ['developer-tools', 'relational', 'postgresql-logo'],
  ];
  for (const [pageId, key, id] of samples) {
    await page.goto('/elements/' + pageId + '/');
    const panel = page.locator('[data-elements-preview]');
    await expect(panel.getByRole('status')).toHaveText('12 symbols');
    await panel.getByRole('searchbox', { name: 'Filter symbols' }).fill(key);
    await expect(panel.getByRole('status')).toHaveText('1 symbol');
    const row = panel.locator('[data-mark="' + id + '"]');
    await expect(row).toBeVisible();
    const before = await row.locator('svg').evaluate((el) => getComputedStyle(el).color);
    await panel.getByRole('checkbox', { name: 'Monochrome' }).check();
    const after = await row.locator('svg').evaluate((el) => getComputedStyle(el).color);
    expect(after).not.toBe(before);
    await panel.getByRole('searchbox', { name: 'Filter symbols' }).fill('no matches anywhere');
    await expect(panel.getByRole('status')).toHaveText('No symbols match.');
  }
});
