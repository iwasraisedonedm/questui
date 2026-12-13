import { expect, test } from '@playwright/test';
test('original symbol index pages and filters 81 actual local marks', async ({ page }) => {
  await page.goto('/elements/logos/');
  const p = page.locator('[data-elements-preview]');
  await expect(p.getByRole('status')).toHaveText('Showing 1 to 8 of 81 original symbols.');
  await p.getByRole('button', { name: 'Next symbols' }).click();
  await expect(p.getByRole('status')).toHaveText('Showing 9 to 16 of 81 original symbols.');
  await p.getByRole('searchbox', { name: 'Filter symbols' }).fill('auth0');
  await expect(p.getByRole('status')).toHaveText('Showing 1 to 1 of 1 original symbols.');
  await expect(p.locator('[data-mark="auth0-logo"] svg path')).toHaveAttribute('d', /^M12 3/);
});
