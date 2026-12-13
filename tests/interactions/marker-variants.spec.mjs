import { expect, test } from '@playwright/test';

test('marker link and reset preserve native semantics', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const sample = page.locator('#uiable-marker-links');
  const select = sample.getByRole('combobox', { name: 'Review severity' });
  await select.selectOption('blocking');
  await sample.getByRole('button', { name: 'Reset review filter' }).press('Enter');
  await expect(select).toHaveValue('all');
  await sample.getByRole('link', { name: 'View the operating guide' }).press('Enter');
  await expect(page).toHaveURL(/\/operations-guide\/$/);
});

test('marker statuses remain readable without decorative motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/reference-patterns/');
  const active = page.locator('#uiable-marker-status');
  await expect(active.getByRole('status')).toHaveCount(2);
  await expect(active.locator('.tui-marker-label')).toHaveText([
    'Queue verification running',
    'Checking package installs',
  ]);
  await expect(active.locator('[data-marker="separator"]')).toContainText('Checking package installs');
  const sweep = page.locator('#uiable-marker-shimmer');
  await expect(sweep.getByRole('status')).toHaveCount(2);
  expect(
    await sweep
      .locator('.tui-marker-label')
      .evaluateAll((labels) => labels.map((node) => getComputedStyle(node, '::after').animationName)),
  ).toEqual(['none', 'none']);
});
