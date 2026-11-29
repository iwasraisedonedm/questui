import { test, expect } from '@playwright/test';
import { blocks } from '../../packages/blocks/src/catalog.mjs';

test('all block routes are discoverable, uniquely labeled and fit mobile', async ({ page, request }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/blocks/');
  await expect(page.locator('[data-block]')).toHaveCount(blocks.length);
  for (const block of blocks) {
    const item = await request.get('/r/' + block.name + '.json');
    expect(item.ok()).toBeTruthy();
    expect((await item.json()).type).toBe('registry:block');
    const response = await page.goto(block.route);
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByRole('heading', { level: 1, name: block.title })).toBeVisible();
    await expect(page.getByRole('region', { name: block.title, exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  }
});
test('blocks preserve real filtering, disclosure, navigation and exact measurement states', async ({ page }) => {
  await page.goto('/blocks/service-health/');
  const filter = page.getByRole('searchbox', { name: 'Filter rows' });
  await filter.fill('degraded');
  await expect(page.getByRole('row', { name: /Worker/ })).toBeVisible();
  await expect(page.getByRole('row', { name: /API/ })).toBeHidden();
  await expect(page.getByRole('status')).toContainText('1 of 3 rows');
  await filter.fill('no match');
  await expect(page.getByRole('status')).toContainText('0 of 3 rows');
  await page.goto('/blocks/agent-review-queue/');
  const summary = page.locator('summary').filter({ hasText: 'Inspect tool result' });
  await summary.press('Enter');
  await expect(page.getByText('The caller did not provide a result. No tool will be started here.')).toBeVisible();
  await summary.press('Enter');
  await expect(page.getByText('The caller did not provide a result. No tool will be started here.')).toBeHidden();
  await page.goto('/blocks/kpi-comparison/');
  await page.getByText('Data table', { exact: true }).click();
  await expect(page.getByRole('row', { name: 'Tuesday 0 requests' })).toBeVisible();
  await expect(page.getByText('Not reported', { exact: true })).toBeVisible();
  await page.goto('/blocks/workspace-navigation/');
  const nav = page.getByRole('navigation', { name: 'Workspace navigation destinations' });
  await expect(nav.getByRole('link', { name: 'Workspace navigation' })).toHaveAttribute('aria-current', 'page');
  await nav.getByRole('link', { name: 'Blocks library' }).click();
  await expect(page).toHaveURL(/\/blocks\/$/);
  await page.goto('/blocks/incident-updates/');
  await expect(page.getByText('Recovery audit', { exact: true })).toBeVisible();
  await expect(page.getByText('[PENDING]', { exact: true })).toBeVisible();
});

test('expanded catalog filters entries by category and name', async ({ page }) => {
  await page.goto('/blocks/');
  await expect(page.getByRole('status')).toHaveText(`${blocks.length} blocks`);
  await page.getByRole('combobox', { name: 'Category' }).selectOption('AI & agents');
  await expect(page.getByRole('status')).toHaveText('10 blocks');
  await page.getByRole('searchbox', { name: 'Search blocks' }).fill('prompt playground');
  await expect(page.getByRole('status')).toHaveText('1 block');
  await expect(page.getByRole('link', { name: 'Prompt playground', exact: true })).toBeVisible();
  await page.getByRole('searchbox', { name: 'Search blocks' }).fill('zz-not-a-block');
  await expect(page.getByRole('status')).toHaveText('No blocks match the filters.');
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.getByRole('status')).toHaveText(`${blocks.length} blocks`);
  await expect(page.getByRole('searchbox', { name: 'Search blocks' })).toBeFocused();
});

test('new block patterns preserve draft, checklist, change, facts and progress behavior', async ({ page }) => {
  await page.goto('/blocks/prompt-playground/');
  const task = page.getByRole('textbox', { name: 'Task instruction' });
  await page.getByRole('button', { name: 'Review draft' }).click();
  await expect(page.getByRole('status')).toContainText('Draft only');
  await task.fill('Summarize the local document');
  await page.getByRole('button', { name: 'Review draft' }).click();
  await expect(page.getByRole('status')).toContainText('Nothing was sent.');
  await expect(page.getByText('Summarize the local document', { exact: true })).toBeVisible();
  await task.fill('Updated');
  await expect(page.getByText('Summarize the local document', { exact: true })).toHaveCount(0);
  await page.goto('/blocks/deployment-verification/');
  const choice = page.getByRole('checkbox', { name: 'Check preview route' });
  await choice.press('Space');
  await expect(choice).toBeChecked();
  await expect(page.getByRole('status')).toHaveText('2 of 3 complete');
  await page.goto('/blocks/agent-approval-checklist/');
  await expect(page.getByRole('checkbox', { name: /Obtain explicit owner approval/ })).toBeDisabled();
  await page.goto('/blocks/agent-configuration-diff/');
  await expect(page.getByText('Approval required: true', { exact: true })).toBeVisible();
  await page.goto('/blocks/session-state-inspector/');
  await expect(page.getByText('Credential data', { exact: true })).toBeVisible();
  await page.goto('/blocks/token-budget-meter/');
  await expect(page.getByRole('progressbar', { name: 'Input context' })).toHaveAttribute('value', '48000');
  await expect(page.getByText('Progress unavailable', { exact: true })).toBeVisible();
});

test('editorial specimen keeps navigation, disclosures and data available without scripts', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 800 },
  });
  try {
    const page = await context.newPage();
    await page.goto('/blocks/editorial-specimen/');
    await expect(page.locator('script')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1, name: 'Fieldwork Studio' })).toBeVisible();
    await page.getByRole('link', { name: /Selected work/ }).click();
    await expect(page).toHaveURL(/#work$/);
    await page.locator('summary').filter({ hasText: 'Details for Relay Console' }).press('Enter');
    await expect(page.getByText(/keeps review evidence beside/)).toBeVisible();
    await expect(page.getByRole('table').getByRole('cell', { name: '—', exact: true })).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  } finally {
    await context.close();
  }
});

test('lined blocks keep their useful behavior without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 800 },
  });
  try {
    const page = await context.newPage();
    await page.goto('/blocks/lined-specimen/');
    await expect(page.locator('script')).toHaveCount(0);
    await page.getByRole('link', { name: 'Jump to studio record' }).click();
    await expect(page).toHaveURL(/#record$/);
    await page.getByText('Data table', { exact: true }).press('Enter');
    await expect(page.getByRole('row', { name: 'W05 84' })).toBeVisible();
    await page.locator('summary').filter({ hasText: 'Tooling partners' }).press('Enter');
    await expect(page.getByText('Signal Yard', { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    await page.goto('/blocks/lined-route-recovery/');
    await page.locator('summary').filter({ hasText: 'Components' }).press('Enter');
    await expect(page.getByRole('link', { name: 'Open Components' })).toBeVisible();
    await page.goto('/blocks/lined-sign-in/');
    await expect(page.locator('input[autocomplete="username"]')).toBeDisabled();
    await expect(page.locator('button[type="submit"]')).toBeDisabled();
  } finally {
    await context.close();
  }
});

test('platform workflows keep local operations and host submissions distinct', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/blocks/platform-specimen/');
  await expect(page.getByRole('heading', { level: 1, name: 'ATLAS / PRODUCT WORKBENCH' })).toBeVisible();
  await page.locator('summary').filter({ hasText: 'Platform data & observability' }).press('Enter');
  await expect(page.getByRole('link', { name: 'File review workbench' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await page.goto('/blocks/platform-file-audit/');
  await page.getByRole('searchbox', { name: 'Filter rows' }).fill('runbook');
  await expect(page.getByRole('row', { name: /runbook.md/ })).toBeVisible();
  await expect(page.getByRole('row', { name: /export.csv/ })).toBeHidden();
  await page.goto('/blocks/platform-workspace-setup/');
  await expect(page.getByRole('button', { name: 'Continue to team' })).toBeDisabled();
  await page.goto('/blocks/platform-product-comparison/');
  await expect(page.getByRole('row', { name: /Warranty.*Not reported/ })).toBeVisible();
  await page.goto('/blocks/platform-delivery-board/');
  await expect(page.getByRole('region', { name: 'Lane snapshot' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Lane snapshot' }).getByRole('combobox')).toHaveCount(0);
  await page.goto('/blocks/platform-evidence-upload/');
  await expect(page.getByLabel('Evidence files')).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Upload selected files' })).toBeDisabled();
  await page.goto('/blocks/platform-service-topology/');
  await expect(page.getByText('Dispatches', { exact: true }).filter({ visible: true })).toBeVisible();
});
