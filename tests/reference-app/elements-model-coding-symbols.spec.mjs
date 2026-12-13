import { expect, test } from '@playwright/test';
test('symbol indexes support actual local search and independent monochrome state', async ({ page }) => {
  const cases = [
    ['ai-services', 'embedding', 'cohere-logo'],
    ['agentic-coding', 'repository workflows', 'codex-logo'],
  ];
  for (const [slug, filter, id] of cases) {
    await page.goto('/elements/' + slug + '/');
    const panel = page.locator('[data-elements-preview]');
    await expect(panel.getByRole('status')).toHaveText('12 symbols');
    await panel.getByRole('searchbox', { name: 'Filter symbols' }).fill(filter);
    await expect(panel.getByRole('status')).toHaveText('1 symbol');
    const result = panel.locator('[data-mark="' + id + '"]');
    await expect(result).toBeVisible();
    const symbol = result.locator('svg');
    await expect(symbol).toHaveClass(/text-terminal-accent/);
    await panel.getByRole('checkbox', { name: 'Monochrome' }).check();
    await expect(symbol).toHaveClass(/text-terminal-fg/);
  }
});
