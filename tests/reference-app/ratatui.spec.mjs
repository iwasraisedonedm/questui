import { expect, test } from '@playwright/test';

async function open(page, slug) {
  await page.goto('/ratatui/' + slug + '/');
  const specimen = page.locator('[data-ratatui-preview]');
  await expect(specimen.getByRole('heading', { level: 2 })).toBeVisible();
  return specimen;
}

test('chart series visibility and data remain independent', async ({ page }) => {
  const root = await open(page, 'chart');
  await root.getByRole('checkbox', { name: 'Baseline' }).uncheck();
  await expect(root.locator('[data-series=line]')).toHaveAttribute('visibility', 'hidden');
  await expect(root.locator('[data-series=scatter]')).toHaveAttribute('visibility', 'visible');
  await expect(root.getByRole('status')).toHaveText('1 of 2 plotted series visible.');
  await root.getByText('Latency data', { exact: true }).click();
  await expect(root.getByRole('table').getByRole('cell', { name: '61', exact: true })).toBeVisible();
});

test('canvas toggles marker and path layers with readable coordinates', async ({ page }) => {
  const root = await open(page, 'canvas');
  const relays = root.getByRole('checkbox', { name: 'Relays' });
  await relays.focus();
  await relays.press('Space');
  await expect(root.locator('[data-plot-layer=relays]')).toHaveAttribute('visibility', 'hidden');
  await expect(root.locator('[data-plot-layer=links]')).toHaveAttribute('visibility', 'visible');
  await expect(root.getByText('(162, 46)', { exact: true })).toBeVisible();
  await relays.check();
  await expect(root.locator('[data-plot-layer=relays]')).toHaveAttribute('visibility', 'visible');
});

test('calendar switches months and announced events stay on their dates', async ({ page }) => {
  const root = await open(page, 'calendar');
  await expect(root.getByRole('table', { name: 'November 2026' })).toBeVisible();
  const month = root.getByRole('combobox', { name: 'Month' });
  await month.focus();
  await month.press('ArrowDown');
  await expect(month).toBeFocused();
  const table = root.getByRole('table', { name: 'December 2026' });
  await expect(table.getByRole('cell', { name: /21\s*:\s*Release/ })).toBeVisible();
  await expect(table.getByRole('cell', { name: '31', exact: true })).toBeVisible();
  await expect(root.getByRole('table', { name: 'November 2026' })).toBeHidden();
});

test('job radios and tabs expose keyboard selection', async ({ page }) => {
  const jobs = await open(page, 'list');
  const first = jobs.getByRole('radio', { name: /Collect metrics/ });
  const second = jobs.getByRole('radio', { name: /Build snapshot/ });
  await first.focus();
  await first.press('ArrowDown');
  await expect(second).toBeChecked();
  await expect(jobs.getByRole('status').getByText(/Build snapshot/)).toBeVisible();
  const tabs = await open(page, 'tabs');
  const overview = tabs.getByRole('tab', { name: 'Overview' });
  await overview.focus();
  await overview.press('End');
  await expect(tabs.getByRole('tab', { name: 'Output' })).toBeFocused();
  await expect(tabs.getByRole('tab', { name: 'Output' })).toHaveAttribute('aria-selected', 'true');
  await expect(tabs.getByRole('tabpanel')).toContainText('No warnings.');
});

test('native scrollports and vertical position stay synchronized', async ({ page }) => {
  const root = await open(page, 'scrollbar');
  const progress = root.getByRole('progressbar', { name: 'Vertical log position' });
  const region = root.getByRole('region', { name: 'Diagnostic run log' });
  await region.focus();
  await region.press('End');
  await expect(progress).toHaveJSProperty('value', 100);
  await root.getByRole('button', { name: 'Top' }).click();
  await expect(progress).toHaveJSProperty('value', 0);
  await root.getByRole('button', { name: 'Bottom' }).click();
  await expect(progress).toHaveJSProperty('value', 100);
  const horizontal = root.getByRole('region', { name: 'Full diagnostic command' });
  await horizontal.focus();
  await horizontal.press('ArrowRight');
  await expect.poll(() => horizontal.evaluate((node) => node.scrollLeft)).toBeGreaterThan(0);
});

test('table sorts numbers in both directions and keeps button focus', async ({ page }) => {
  const root = await open(page, 'table');
  const button = root.getByRole('button', { name: 'Latency' });
  await button.focus();
  await button.press('Enter');
  const header = root.getByRole('columnheader', { name: 'Latency' });
  const rows = root.locator('tbody tr');
  await expect(header).toHaveAttribute('aria-sort', 'ascending');
  await expect(rows.first()).toContainText('relay-d');
  await expect(rows.last()).toContainText('relay-e');
  await button.press('Enter');
  await expect(header).toHaveAttribute('aria-sort', 'descending');
  await expect(rows.first()).toContainText('relay-e');
  await expect(button).toBeFocused();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('calendar tables and chart data remain readable', async ({ page }) => {
    const root = await open(page, 'calendar');
    await expect(root.getByRole('table')).toHaveCount(3);
    await expect(root.getByRole('combobox')).toHaveCount(0);
    const chart = await open(page, 'chart');
    await chart.getByText('Latency data', { exact: true }).click();
    await expect(chart.getByRole('table')).toBeVisible();
  });
});
