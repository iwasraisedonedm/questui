import { expect, test } from '@playwright/test';
const part = (page, id) => page.locator('#' + id + ' [data-pattern-frame]');
test('the closable badge removes itself, reports status and restores a focus destination', async ({ page }) => {
  const id = 'uiable-badge-closable';
  await page.goto('/reference-patterns/#' + id);
  const root = part(page, id),
    button = root.getByRole('button', { name: 'Remove queued tag' });
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(button).toBeHidden();
  await expect(root.getByRole('status')).toHaveText('Queued tag removed.');
  await expect(root.getByRole('status')).toBeFocused();
});
test('linked badge takes keyboard users to its actual local destination', async ({ page }) => {
  const id = 'uiable-badge-link';
  await page.goto('/reference-patterns/#' + id);
  const root = part(page, id);
  await root.getByRole('link', { name: 'Review build' }).focus();
  await page.keyboard.press('Enter');
  await expect(root.getByText('Local build details reached.')).toBeVisible();
});
