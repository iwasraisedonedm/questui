import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/reference-patterns/#' + id);
  return page.locator('#' + id + ' [data-pattern-frame]');
};
test('looped carousel wraps to its final independently rendered slide', async ({ page }) => {
  const root = await render(page, 'nine-carousel-looped-demo');
  const position = root.locator('[data-carousel-position]');
  await expect(position).toHaveText('Slide 1 of 4');
  await root.getByRole('button', { name: 'Previous slide' }).click();
  await expect(position).toHaveText('Slide 4 of 4');
  await expect(root.getByAltText('Split original diagram')).toBeVisible();
});
test('thumbnail control moves the carousel and exposes the current slide', async ({ page }) => {
  const root = await render(page, 'nine-carousel-thumbnail-demo');
  const thumb = root.getByRole('button', { name: 'Slide 3 of 4: Split' });
  await thumb.click();
  await expect(thumb).toHaveAttribute('aria-current', 'true');
  await expect(root.locator('[data-carousel-position]')).toHaveText('Slide 3 of 4');
});
test('picker time composition reads the picked date and the real native time', async ({ page }) => {
  const root = await render(page, 'uiable-date-picker-time');
  await root.locator('input[type=date]').fill('2026-12-24');
  await root.getByLabel('Start time').fill('16:45');
  await root.getByRole('button', { name: 'Preview local schedule' }).click();
  await expect(root.getByRole('status').filter({ hasText: 'Scheduled locally' })).toHaveText(
    'Scheduled locally for 2026-12-24 at 16:45.',
  );
});
