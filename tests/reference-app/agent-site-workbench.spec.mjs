import { expect, test } from '@playwright/test';

test('agent workbench composes trace, token budget, workflow, native model and local prompt', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto('/agent-workbench/');
  await expect(page.getByText('Fixture analyst')).toBeVisible();
  await expect(page.getByText('Snapshot queue')).toBeVisible();
  await expect(page.getByRole('region', { name: 'Agent timeline' })).toContainText('Fixture reviewed');
  await expect(page.getByRole('group', { name: 'Fixture response' })).toContainText('The supplied fixture');
  const trace = page.getByRole('region', { name: 'Tool trace and usage' });
  await trace.locator('summary').click();
  await expect(trace.getByRole('region', { name: 'fixture_read result' })).toContainText('two records');
  await expect(trace.getByRole('meter', { name: 'Context' })).toHaveJSProperty('value', 24);
  const model = page.getByRole('combobox', { name: 'Fixture model' });
  await expect(model).toHaveValue('local');
  await expect(model.locator('option[value=disabled]')).toBeDisabled();
  await expect(page.getByText('review.txt')).toBeVisible();
  await page.getByRole('textbox', { name: 'Review prompt' }).fill('Inspect');
  await page.getByRole('button', { name: 'Preview prompt' }).click();
  await expect(page.getByText('Previewed 7 characters locally. Nothing was sent.')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('website composition preserves native landmarks, linked sections, matrix and code text', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto('/site-workbench/');
  await expect(page.getByRole('heading', { name: 'Site Workbench' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'ASCII mark: SITE TUI' })).toBeVisible();
  await expect(page.getByRole('table', { name: 'Fixture feature matrix' })).toContainText('Included');
  await expect(page.getByText('Lab', { exact: true })).toBeVisible();
  await expect(page.getByText('Signal Workbench', { exact: true })).toBeVisible();
  await page
    .getByRole('navigation', { name: 'Fixture documentation topics' })
    .getByRole('link', { name: 'API reference' })
    .click();
  await expect(page).toHaveURL(/#api$/);
  await expect(page.getByText('<StatusBar label="Fixture status" />', { exact: true })).toBeVisible();
  await expect(page.getByText('v0.1 fixture', { exact: true })).toBeVisible();
  await expect(page.getByText('TUI reference', { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
