import { expect, test } from '@playwright/test';
const w = (page) => page.locator('[data-elements-preview]');
test('package symbols are distinct and filter by real name', async ({ page }) => {
  await page.goto('/elements/package-managers/');
  const root = w(page);
  const shapes = await root.locator('[data-symbol] path').evaluateAll((ns) => ns.map((n) => n.getAttribute('d')));
  expect(new Set(shapes).size).toBe(4);
  await root.getByRole('searchbox', { name: 'Filter symbols' }).fill('Workspace');
  await expect(root.getByRole('status')).toHaveText('1 symbol');
  await expect(root.locator('[data-mark="pnpm-logo"]')).toBeVisible();
});
test('language index changes all pictograms to the semantic monochrome role', async ({ page }) => {
  await page.goto('/elements/programming-languages/');
  const root = w(page);
  await expect(root.locator('[data-symbol]')).toHaveCount(15);
  await root.getByRole('checkbox', { name: 'Monochrome' }).check();
  await expect(root.locator('[data-symbol].text-terminal-fg')).toHaveCount(15);
  await root.getByRole('searchbox', { name: 'Filter symbols' }).fill('zznot');
  await expect(root.getByRole('status')).toHaveText('No symbols match.');
});
