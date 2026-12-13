import { expect, test } from '@playwright/test';
test('platform collections find specific symbols by their original description', async ({ page }) => {
  const cases = [
    ['social-media', 'viewer chat', 'twitch-logo', 8],
    ['tech-giants', 'accelerators', 'nvidia-logo', 16],
  ];
  for (const [id, query, mark, count] of cases) {
    await page.goto('/elements/' + id + '/');
    const p = page.locator('[data-elements-preview]');
    await expect(p.getByRole('status')).toHaveText(count + ' symbols');
    await p.getByRole('searchbox', { name: 'Filter symbols' }).fill(query);
    await expect(p.getByRole('status')).toHaveText('1 symbol');
    const symbol = p.locator('[data-mark="' + mark + '"] svg');
    await expect(symbol).toBeVisible();
    await p.getByRole('checkbox', { name: 'Monochrome' }).check();
    await expect(symbol).toHaveClass(/text-terminal-fg/);
  }
});
