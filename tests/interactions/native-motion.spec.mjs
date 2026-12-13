import { test, expect } from '@playwright/test';

test('existing controls stay visible and semantic with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/components/browse/layout-navigation/');
  const tabs = page.locator('[data-component-preview="tabs"]');
  await expect(tabs.getByRole('tab', { selected: true })).toBeVisible();
  await expect(tabs.getByRole('tabpanel', { name: 'Events' })).toBeVisible();
  const accordion = page.locator('[data-component-preview="accordion"] details').first();
  await expect(accordion).not.toHaveAttribute('open');
  await accordion.locator('summary').press('Enter');
  await expect(accordion).toHaveAttribute('open', '');
});
