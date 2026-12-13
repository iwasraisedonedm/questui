import { expect, test } from '@playwright/test';
const p = (page, id) => page.locator('#' + id + ' [data-pattern-frame]');
test('a broken local image reveals initials and keeps the accessible name', async ({ page }) => {
  await page.goto('/reference-patterns/#uiable-avatar-fallback');
  const avatar = p(page, 'uiable-avatar-fallback').getByRole('img', { name: 'Casey Reed' });
  await expect(avatar.locator('[data-avatar-fallback]')).toBeVisible();
  await expect(avatar.locator('[data-avatar-fallback]')).toHaveText('CR');
});
test('profile menu opens and reaches the real local destination', async ({ page }) => {
  await page.goto('/reference-patterns/#uiable-avatar-dropdown');
  const root = p(page, 'uiable-avatar-dropdown');
  await root.locator('summary').click();
  await root.getByRole('link', { name: 'View local profile' }).click();
  await expect(root.getByText('Sample profile: Release reviewer.')).toBeVisible();
});
