import { expect, test } from '@playwright/test';
const frame = (page, id) => page.locator('#' + id + ' [data-pattern-frame]');
test('the progress control updates the actual progress value and visible percentage', async ({ page }) => {
  const id = 'uiable-progress-controlled';
  await page.goto('/reference-patterns/#' + id);
  const p = frame(page, id),
    setting = p.getByRole('slider', { name: 'Set fixture completion' });
  await setting.focus();
  await page.keyboard.press('End');
  await expect(p.getByRole('progressbar', { name: 'Fixture completion' })).toHaveAttribute('value', '100');
  await expect(p.locator('[data-visible-progress]')).toHaveText('100%');
});
test('step progress exposes the current step without treating it as done', async ({ page }) => {
  const id = 'uiable-progress-with-steps';
  await page.goto('/reference-patterns/#' + id);
  const p = frame(page, id);
  await expect(p.locator('[data-step-state="complete"]')).toHaveCount(2);
  await expect(p.locator('[aria-current="step"]')).toContainText('Verify');
  await expect(p.locator('[data-step-state="pending"]')).toContainText('Document');
});
