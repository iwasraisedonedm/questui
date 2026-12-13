import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/reference-patterns/#' + id);
  return page.locator('#' + id + ' [data-pattern-frame]');
};
test('checking for local results produces a true match or empty state', async ({ page }) => {
  const root = await render(page, 'uiable-empty-input-group');
  const input = root.getByRole('textbox', { name: 'Fixture label' }),
    submit = root.getByRole('button', { name: 'Search local labels' });
  await input.fill('not found');
  await submit.click();
  await expect(root.getByRole('status')).toHaveText('No fixtures matched not found.');
  await input.fill('palette');
  await submit.click();
  await expect(root.getByRole('status')).toHaveText('Found local category: palette.');
});
test('local reload shows a pending state and settles into the empty result', async ({ page }) => {
  const root = await render(page, 'uiable-spinner-empty');
  await root.getByRole('button', { name: 'Reload fixture' }).click();
  await expect(root.getByRole('button', { name: 'Reload fixture' })).toHaveAttribute('aria-busy', 'true');
  await expect(root.getByRole('status')).toHaveText('Reload complete. This fixture has no reports.');
});
test('placeholder exposes one named live status and hides its decorative lines', async ({ page }) => {
  const root = await render(page, 'uiable-skeleton-text');
  const status = root.getByRole('status');
  await expect(status).toHaveText('Loading text block');
  await expect(status.locator('span[aria-hidden=true]')).toHaveCount(5);
});
