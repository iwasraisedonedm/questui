import { test, expect } from '@playwright/test';
test('toggle changes an accessible pressed state; managed controls stay disabled', async ({ page }) => {
  await page.goto('/reference-patterns/#nine-toggle-demo');
  let scope = page.locator('#nine-toggle-demo [data-pattern-frame]');
  const toggle = scope.getByRole('button', { name: 'Enable focus mode' });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.focus();
  await toggle.press('Space');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(scope.getByRole('status')).toHaveText('Enable focus mode enabled.');
  await page.goto('/reference-patterns/#nine-toggle-disabled-demo');
  scope = page.locator('#nine-toggle-disabled-demo [data-pattern-frame]');
  await expect(scope.getByRole('button', { name: 'Managed visibility' })).toBeDisabled();
});
test('only the local fixture is copied to the actual clipboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/reference-patterns/#uiable-button-copy');
  const scope = page.locator('#uiable-button-copy [data-pattern-frame]');
  await scope.getByRole('button', { name: 'Copy fixture command' }).click();
  await expect(scope.getByRole('status')).toHaveText('Fixture command copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toEqual('questui preview --fixture terminal');
});
test('dismissal hides its card and restores focus to the center', async ({ page }) => {
  await page.goto('/reference-patterns/#uiable-alert-dismissible-warning');
  const scope = page.locator('#uiable-alert-dismissible-warning [data-pattern-frame]');
  const button = scope.getByRole('button', { name: 'Dismiss review window closing' });
  await expect(button).toBeVisible();
  await button.focus();
  await button.press('Enter');
  await expect(scope.getByText('Inspect outstanding items before leaving the demo.')).toBeHidden();
  await expect(scope.getByRole('heading', { name: 'Notification center' })).toBeFocused();
});
test('local action announces the actual outcome', async ({ page }) => {
  await page.goto('/reference-patterns/#uiable-alert-action');
  const scope = page.locator('#uiable-alert-action [data-pattern-frame]');
  await scope.getByRole('button', { name: 'Run local validation' }).click();
  await expect(scope.getByRole('status')).toHaveText('Local fixture check passed; no server was contacted.');
});
test('stateful action closes its busy state and leaves an outcome', async ({ page }) => {
  await page.goto('/reference-patterns/#uiable-button-contextual-feedback');
  const scope = page.locator('#uiable-button-contextual-feedback [data-pattern-frame]');
  const button = scope.getByRole('button', { name: 'Check local status' });
  await button.click();
  await expect(button).toHaveAttribute('aria-busy', 'true');
  await expect(button).toHaveAttribute('data-button-outcome', 'success');
  await expect(button).not.toHaveAttribute('aria-busy');
  await expect(scope.getByRole('status')).toHaveText('Local check complete.');
});
