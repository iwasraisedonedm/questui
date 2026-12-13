import { expect, test } from '@playwright/test';

const workbench = (page) => page.locator('[data-termcn-preview]');

test('deep review streams semantic sections and updates the fixture meter', async ({ page }) => {
  await page.goto('/termcn/ai-session/');
  const root = workbench(page);
  await root.getByLabel('Model').selectOption('deep');
  await root.getByLabel('Review prompt').fill('Inspect the Options anchor');
  await root.getByRole('button', { name: 'Run review' }).click();
  await expect(root.locator('[data-user-message]')).toHaveText('Inspect the Options anchor');
  await expect(root.locator('[data-run-status]')).toContainText('streaming');
  await expect(root.getByRole('heading', { name: 'Follow-up' })).toBeVisible();
  await expect(root.locator('[data-output-count]')).toHaveText('96');
  await expect(root.locator('[data-budget]')).toHaveJSProperty('value', 120);
});

test('stop keeps visible partial output and approval only changes local preview', async ({ page }) => {
  await page.goto('/termcn/ai-session/');
  const root = workbench(page);
  await root.getByRole('button', { name: 'Run review' }).click();
  await expect(root.getByRole('heading', { name: 'Finding' })).toBeVisible();
  await root.getByRole('button', { name: 'Stop reply' }).click();
  await expect(root.getByRole('heading', { name: 'Finding' })).toBeVisible();
  await expect(root.getByRole('heading', { name: 'Verify' })).toBeHidden();
  await expect(root.getByRole('button', { name: 'Run review' })).toBeFocused();
  await root.getByRole('button', { name: 'Allow preview' }).click();
  await expect(root.locator('[data-approved]')).toBeVisible();
  await expect(root.locator('[data-run-status]')).toContainText('No change was written');
  await root.getByText('Proposed diff', { exact: true }).click();
  await expect(root.getByText('Options anchor', { exact: true })).toBeVisible();
});

test('the coverage filter separates real examples from declarations', async ({ page }) => {
  await page.goto('/catalog/termcn/');
  await expect(page.getByRole('heading', { name: 'TermCN', exact: true })).toBeVisible();
  const query = page.getByRole('searchbox', { name: 'Filter TermCN names' });
  await query.fill('tool-approval');
  await expect(page.getByRole('link', { name: 'Install tool-approval', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'opentui source for tool-approval-demo', exact: true })).toBeVisible();
  await query.fill('no-such-reference');
  await expect(page.getByText('No registry patterns match.', { exact: true })).toBeVisible();
  await expect(page.getByText('No examples match.', { exact: true })).toBeVisible();
  await query.clear();
  await expect(page.locator('[data-filter-status]')).toHaveText('179 registry names, 172 examples.');
});

test('retry is explicit, bounded and resettable', async ({ page }) => {
  await page.goto('/termcn/recoverable-read/');
  const root = workbench(page);
  await root.getByRole('button', { name: 'Read fixture' }).click();
  await expect(root.getByRole('status')).toContainText('Read failed');
  await root.getByRole('button', { name: 'Retry read' }).click();
  await expect(root.getByRole('status')).toHaveText('Read complete on attempt 2 of 2.');
  await expect(root.locator('[data-result]')).toContainText('"ready"');
  await root.getByRole('button', { name: 'Reset' }).click();
  await expect(root.getByRole('button', { name: 'Read fixture' })).toBeFocused();
  await expect(root.locator('[data-result]')).toBeHidden();
});

test('the clock updates its accessible time and selected zone', async ({ page }) => {
  await page.goto('/termcn/wall-clock/');
  const root = workbench(page);
  await root.getByLabel('Time zone').selectOption('Asia/Tokyo');
  await expect(root.locator('[data-zone-name]')).toHaveText('Tokyo');
  await expect(root.locator('time')).toHaveAttribute('datetime', /T\d{2}:\d{2}:\d{2}/);
});

test.describe('without script', () => {
  test.use({ javaScriptEnabled: false });
  test('native fallback preserves the static review and the coverage table', async ({ page }) => {
    await page.goto('/termcn/ai-session/');
    await expect(workbench(page).getByRole('heading', { name: 'Finding' })).toBeVisible();
    await expect(workbench(page).getByRole('button', { name: 'Run review' })).toHaveCount(0);
    await page.goto('/catalog/termcn/');
    await expect(page.getByRole('link', { name: 'Preview tool-approval', exact: true })).toBeVisible();
  });
});
