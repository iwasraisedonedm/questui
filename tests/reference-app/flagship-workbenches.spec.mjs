import { test, expect } from '@playwright/test';

test('flagship routes preserve current destination, narrow reflow and observed values', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto('/flagships/');
  await expect(page.getByRole('heading', { name: 'Flagship workbenches' })).toBeVisible();
  await page.getByRole('link', { name: 'Infrastructure console' }).click();
  await expect(page.getByRole('link', { name: 'Overview', exact: true })).toHaveAttribute('aria-current', 'page');
  const search = page.getByRole('searchbox', { name: 'Filter rows' });
  await search.fill('not reported');
  await expect(page.getByRole('row', { name: /Cache/ })).toBeVisible();
  await expect(page.getByRole('row', { name: /Local health check/ })).toBeHidden();
  await search.fill('no result');
  await expect(page.locator('[data-table-status]')).toHaveText('0 of 4 rows');
  await search.clear();
  await expect(search).toBeFocused();
  await expect(page.getByRole('row', { name: /Local health check/ })).toContainText('0 ms');
  await expect(page.getByText('Progress unavailable')).toBeVisible();
  await page.getByRole('link', { name: 'Incidents', exact: true }).click();
  await expect(page).toHaveURL(/\/flagships\/infrastructure\/incidents\/$/);
  await expect(page.getByRole('link', { name: 'Incidents', exact: true })).toHaveAttribute('aria-current', 'page');
  await expect(page.getByText('Cache observation pending')).toBeVisible();
  for (const route of [
    '/flagships/infrastructure/',
    '/flagships/infrastructure/incidents/',
    '/flagships/agents/',
    '/flagships/api/',
  ]) {
    await page.goto(route);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  }
});

test('agent filters and review states stay local', async ({ page }) => {
  await page.goto('/flagships/agents/');
  await page.getByLabel('Agent', { exact: true }).selectOption('reviewer');
  await page.getByLabel('Trace state').selectOption('complete');
  await expect(page.getByText('No trace events match the selected agent and state.')).toBeVisible();
  await page.getByLabel('Trace state').selectOption('pending');
  await expect(page.locator('[data-agent-results]')).toHaveText('1 fixture event');
  await expect(page.getByText('Unavailable. No observation was supplied.')).toBeVisible();
  await page.getByRole('checkbox', { name: /Validate the evidence source/ }).check();
  await expect(page.locator('[data-agent-review-count]')).toHaveText('1 of 3 items inspected locally');
});

test('API fixture responds locally and distinguishes 404 and zero', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto('/flagships/api/');
  const requests = [];
  page.on('request', (req) => requests.push(req.url()));
  const selection = page.getByRole('combobox', { name: 'Fixture request' });
  const load = page.getByRole('button', { name: 'Load fixture' });
  await selection.selectOption('missing-service');
  await load.press('Enter');
  await expect(page.getByRole('status')).toHaveText('Read unavailable service: 404 Not Found, 24 ms recorded.');
  await expect(page.locator('[data-api-result="missing-service"]')).toBeVisible();
  await expect(page.getByRole('region', { name: 'Recorded response JSON' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  await selection.selectOption('empty-incidents');
  await load.press('Enter');
  await expect(page.locator('[data-api-result="empty-incidents"]')).toContainText('"count": 0');
  await expect(load).toBeFocused();
  expect(requests).toEqual([]);
});

test('advanced grouped grid and terminal search preserve native focus and scoped state', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto('/advanced/');
  const grid = page.getByRole('region', { name: 'Grouped data grid', exact: true });
  const filter = grid.getByRole('searchbox', { name: 'Filter rows' });
  await filter.fill('edge');
  await grid.getByRole('checkbox', { name: 'Select visible rows' }).check();
  await expect(grid.getByText('2 selected')).toBeVisible();
  await filter.fill('worker');
  await expect(grid.getByRole('checkbox', { name: 'Select row worker' })).not.toBeChecked();
  await grid.getByRole('checkbox', { name: 'Select visible rows' }).check();
  await expect(grid.getByText('3 selected')).toBeVisible();
  await filter.clear();
  await grid.getByRole('button', { name: 'Latency (ms)' }).click();
  const edge = grid.locator('[data-table-group]').first();
  await expect(edge.getByRole('row', { name: /Cache/ })).toHaveText(/Cache\s*Edge\s*0/);
  await expect(edge.locator('[data-table-row]').first()).toContainText('Cache');
  await expect(grid.getByRole('checkbox', { name: 'Select row worker' })).toBeChecked();
  const terminal = page.getByRole('region', { name: 'Recorded terminal output', exact: true });
  await terminal.getByRole('combobox', { name: 'Level' }).selectOption('warning');
  await expect(terminal.getByRole('status')).toHaveText('1 of 3 lines');
  await terminal.getByRole('searchbox', { name: 'Find text' }).fill('no such line');
  await expect(terminal.getByRole('status')).toHaveText('No output lines match.');
  await terminal.getByRole('button', { name: 'Clear' }).click();
  await expect(terminal.getByRole('searchbox', { name: 'Find text' })).toBeFocused();
  await expect(terminal.getByRole('status')).toHaveText('3 of 3 lines');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
});

test('opt-in pane width restores, isolates and resets without breaking narrow layouts', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/advanced/');
  const pane = page.getByRole('slider', { name: 'Workspace pane width' });
  const other = page.getByRole('slider', { name: 'Preview pane width' });
  await pane.press('End');
  await expect(pane).toHaveValue('80');
  await expect(other).toHaveValue('50');
  await page.reload();
  await expect(pane).toHaveValue('80');
  await expect(other).toHaveValue('50');
  await page.setViewportSize({ width: 320, height: 800 });
  await expect(pane).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(pane).toHaveValue('80');
  await page.getByRole('button', { name: 'Reset pane size' }).first().click();
  await expect(pane).toBeFocused();
  await expect(pane).toHaveValue('40');
  await page.evaluate(() => localStorage.setItem('tui-pane:v1:advanced.workspace', '999'));
  await page.reload();
  await expect(pane).toHaveValue('40');
});

test('grid column resizing is keyboard-driven and pins identifying cells inside local overflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/advanced/');
  const columns = page.getByRole('combobox', { name: 'Column', exact: true });
  const width = page.getByRole('slider', { name: 'Column width' });
  await columns.selectOption('2');
  await width.press('End');
  await expect(page.locator('[data-grid-width-output]')).toHaveText('320 px');
  await columns.selectOption('0');
  await expect(width).toHaveValue('144');
  await columns.selectOption('2');
  await expect(width).toHaveValue('320');
  const table = page.getByRole('region', { name: 'Observed services table' });
  const pinned = table.getByRole('columnheader', { name: 'Service' });
  const before = await pinned.evaluate((el) => el.getBoundingClientRect().left);
  await table.evaluate((el) => {
    el.scrollLeft = 230;
  });
  const after = await pinned.evaluate((el) => el.getBoundingClientRect().left);
  expect(Math.abs(after - before)).toBeLessThanOrEqual(2);
  expect(await table.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
});

test('starter catalog exposes all ten apps and safe preview commands at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto('/');
  await page.getByRole('link', { name: 'Starters', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'APPLICATION STARTERS' })).toBeVisible();
  await expect(page.locator('[data-starter]')).toHaveCount(10);
  const card = page.locator('[data-starter="analytics-platform"]');
  await card.getByText('Generate and install', { exact: true }).click();
  await expect(card.getByRole('region', { name: 'Analytics Platform scaffold command' })).toContainText(
    'analytics-platform --out',
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
});

test('the examples gallery opens a themed analytics workflow and links back to its starter', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto('/');
  await page.getByRole('link', { name: 'Examples', exact: true }).click();
  await expect(page.locator('[data-flagship] h2')).toHaveCount(6);
  await page.getByRole('link', { name: 'Analytics workspace', exact: true }).press('Enter');
  await expect(page).toHaveURL('/flagships/analytics/');
  await expect(page.locator('html')).toHaveAttribute('data-tui-theme', 'tokyo-night-dark');
  await page.getByRole('combobox', { name: 'Site palette', exact: true }).selectOption('rose-pine-dawn');
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');

  const comparison = page.getByRole('region', { name: 'Session comparison', exact: true });
  await expect(comparison.getByText('Not reported', { exact: true })).toBeVisible();
  await comparison.getByText('Data table', { exact: true }).press('Enter');
  await expect(comparison.getByRole('row', { name: 'Tuesday 0' })).toBeVisible();
  const traffic = page.getByRole('region', { name: 'Traffic sources' });
  await traffic.getByRole('searchbox').fill('referrals');
  await expect(traffic.getByRole('row', { name: 'Referrals 42' })).toBeVisible();
  await expect(traffic.getByRole('row', { name: 'Documentation 78' })).toBeHidden();

  await page.getByRole('link', { name: 'Report review' }).press('Enter');
  await expect(page).toHaveURL(/#report-review$/);
  await expect(page.getByText('Missing acquisition label')).toBeVisible();
  await page.getByRole('checkbox', { name: 'Review absent observations' }).check();
  await expect(page.locator('[data-checklist-count]')).toHaveText('2 of 3 complete');
  await expect(page.getByRole('checkbox', { name: /Approve external report/ })).toBeDisabled();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.getByRole('link', { name: 'Use the Analytics starter' }).press('Enter');
  await expect(page).toHaveURL('/starters/#analytics-platform');
  await expect(
    page.locator('#analytics-platform').getByRole('link', { name: 'Open related live example' }),
  ).toHaveAttribute('href', '/flagships/analytics/');
});
