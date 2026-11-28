import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const inventory = '/flagships/infrastructure/services/';

test('service inventory filters, drills into linked records, and restores the URL state', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto('/flagships/infrastructure/');
  await page.getByRole('link', { name: 'Service Inventory', exact: true }).press('Enter');
  await expect(page).toHaveURL(inventory);

  const search = page.getByRole('searchbox', { name: 'Search services' });
  const status = page.getByRole('combobox', { name: 'Status' });
  const count = page.locator('[data-service-count]');
  const table = page.getByRole('table', { name: 'Service records' });
  const view = page.getByRole('combobox', { name: 'View' });
  const chart = page.locator('figure').filter({ hasText: 'Status across all service records' });
  await expect(count).toHaveText('6 of 6 services');
  await expect(table.getByRole('row')).toHaveCount(7);
  await chart.getByText('Data table', { exact: true }).press('Enter');
  await expect(chart.getByRole('row', { name: 'Healthy 2' })).toBeVisible();
  await search.fill('Data Systems');
  await status.selectOption('healthy');
  await expect(count).toHaveText('1 of 6 services');
  await expect(table.getByRole('row')).toHaveCount(2);
  await expect(table.getByText('0 ms', { exact: true })).toBeVisible();
  await expect(chart.getByRole('row', { name: 'Healthy 2' })).toBeVisible();
  await view.selectOption('cards');
  await expect(table).toHaveCount(0);
  await expect(page.getByRole('list', { name: 'Service cards' }).getByRole('listitem')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'Event ingest', exact: true })).toBeVisible();
  expect(new URL(page.url()).searchParams.get('q')).toBe('Data Systems');
  expect(new URL(page.url()).searchParams.get('status')).toBe('healthy');

  await page.getByRole('link', { name: 'View record: Event ingest' }).press('Enter');
  await expect(page).toHaveURL(inventory + 'event-ingest/');
  await expect(page.getByRole('heading', { name: 'Event ingest', level: 1 })).toBeVisible();
  await expect(page.getByText('0 ms', { exact: true })).toBeVisible();
  await expect(page.getByText('Data Systems', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Queue worker' }).press('Enter');
  await expect(page).toHaveURL(inventory + 'queue-worker/');
  await page.goBack();
  await page.goBack();
  await expect(search).toHaveValue('Data Systems');
  await expect(status).toHaveValue('healthy');
  await expect(view).toHaveValue('cards');
  await expect(count).toHaveText('1 of 6 services');

  await search.fill('not a matching service');
  await expect(count).toHaveText('No services match these filters.');
  await page.getByRole('button', { name: 'Clear filters' }).press('Enter');
  await expect(search).toBeFocused();
  await expect(count).toHaveText('6 of 6 services');
  await expect(page).toHaveURL(inventory + '?view=cards');
  await view.selectOption('table');
  await expect(page).toHaveURL(inventory);
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.setViewportSize({ width: 320, height: 850 });
  const scroll = page.getByRole('region', { name: 'Service records table, scrollable' });
  await scroll.focus();
  expect(await scroll.evaluate((node) => node.scrollWidth > node.clientWidth)).toBe(true);
  await scroll.press('ArrowRight');
  await expect.poll(() => scroll.evaluate((node) => node.scrollLeft)).toBeGreaterThan(0);
  const audit = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(audit.violations).toEqual([]);
});

test('service records and skip navigation work without JavaScript', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 850 } });
  try {
    await page.goto(inventory + '?status=healthy');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { name: 'Service Inventory', level: 1 })).toBeFocused();
    await expect(page.getByRole('searchbox')).toHaveCount(0);
    await expect(page.getByRole('table', { name: 'Service records' }).getByRole('row')).toHaveCount(7);
    await page.getByText('Data table', { exact: true }).press('Enter');
    await expect(page.getByRole('row', { name: 'Healthy 2' })).toBeVisible();
    await page.getByRole('link', { name: 'View record: Cache mirror' }).press('Enter');
    await expect(page).toHaveURL(inventory + 'cache-mirror/');
    await expect(page.getByText('Not reported', { exact: true })).toHaveCount(2);
    const facts = page
      .locator('section')
      .filter({ has: page.getByRole('heading', { name: 'Service record', exact: true }) });
    await expect(facts.getByText('Unknown', { exact: true })).toBeVisible();
    const topology = page.getByRole('region', { name: 'Dependency map for Cache mirror diagram' });
    await expect(topology).toBeVisible();
    await page.getByText('Nodes and connections', { exact: true }).press('Enter');
    await expect(page.getByText('Cache mirror → Artifact store', { exact: true })).toBeVisible();
    await page.getByRole('link', { name: 'Artifact store', exact: true }).press('Enter');
    await expect(page).toHaveURL(inventory + 'artifact-store/');
    await expect(page.getByText('No direct dependencies listed.')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Cache mirror', exact: true })).toBeVisible();
    await page.getByRole('link', { name: 'All services' }).press('Enter');
    await expect(page).toHaveURL(inventory);
  } finally {
    await page.close();
  }
});

test('view feedback runs only for a deliberate switch and respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(inventory);
  const view = page.getByRole('combobox', { name: 'View' });
  const table = page.locator('[data-service-view=table]');
  const cards = page.locator('[data-service-view=cards]');
  const animation = (panel) => panel.evaluate((node) => getComputedStyle(node).animationName);
  await view.focus();
  expect(await animation(table)).toBe('none');
  await view.selectOption('cards');
  expect(await animation(cards)).toContain('service-view-enter');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await view.selectOption('table');
  expect(await animation(table)).toBe('none');
  await expect(page.getByRole('table', { name: 'Service records' })).toBeVisible();
  await expect(view).toBeFocused();
});

test('the status strip and records share one compact workspace', async ({ page }) => {
  await page.setViewportSize({ width: 1120, height: 820 });
  await page.goto(inventory);
  const workspace = page.locator('[data-service-inventory]');
  const overview = workspace.locator('figure');
  const toolbar = workspace.locator('.inventory-toolbar');
  const marks = overview.locator('.tui-bar-chart__row');
  const bounds = await marks.evaluateAll((rows) => rows.map((row) => row.getBoundingClientRect().top));
  expect(new Set(bounds).size).toBe(1);
  await expect(overview).toHaveCSS('border-top-width', '0px');
  await expect(overview).toHaveCSS('border-bottom-width', '1px');
  await expect(toolbar).toHaveCSS('border-bottom-width', '1px');
  const chartInk = await marks
    .first()
    .locator('i')
    .evaluate((node) => {
      const styles = getComputedStyle(node);
      const sample = document.createElement('span');
      sample.style.color = 'var(--tui-muted)';
      node.append(sample);
      return [styles.backgroundColor, getComputedStyle(sample).color];
    });
  expect(chartInk[0]).toBe(chartInk[1]);
  const latency = workspace.getByRole('cell', { name: '0 ms', exact: true });
  await expect(latency).toHaveCSS('font-variant-numeric', 'tabular-nums');
  const table = workspace.getByRole('table', { name: 'Service records' });
  await expect(table.locator('tbody tr').nth(1).locator('th')).toHaveCSS('border-left-width', '0px');
  const tableTop = await table.evaluate((table) => table.getBoundingClientRect().top);
  expect(tableTop).toBeLessThan(325);
  const label = marks.filter({ hasText: 'Maintenance' }).locator('span').first();
  expect(await label.evaluate((el) => el.offsetHeight)).toBeLessThan(25);
});

test('a service detail shows only direct links in both directions and scrolls the topology locally', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(inventory + 'event-ingest/');
  const topology = page.getByRole('region', { name: 'Dependency map for Event ingest diagram' });
  const relationships = page.locator('dl').filter({ hasText: 'Depended on by' });
  const dependencyList = relationships.locator('dd').filter({ hasText: 'Queue worker' });
  const dependentList = relationships.locator('dd').filter({ hasText: 'Edge gateway' });
  await expect(dependencyList.getByRole('link')).toHaveText(['Queue worker']);
  await expect(dependentList.getByRole('link')).toHaveText(['Edge gateway', 'Report export']);
  await expect(topology.locator('svg text')).toHaveText([
    'Edge gateway',
    'Healthy',
    'Report export',
    'Offline',
    'Event ingest',
    'Healthy',
    'Queue worker',
    'Degraded',
  ]);

  await topology.focus();
  await expect(topology).toBeFocused();
  expect(await topology.evaluate((node) => node.scrollWidth > node.clientWidth)).toBe(true);
  await topology.press('ArrowRight');
  await expect.poll(() => topology.evaluate((node) => node.scrollLeft)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.getByText('Nodes and connections', { exact: true }).press('Enter');
  for (const edge of ['Edge gateway → Event ingest', 'Report export → Event ingest', 'Event ingest → Queue worker'])
    await expect(page.getByText(edge, { exact: true })).toBeVisible();
  await expect(page.getByText('Cache mirror', { exact: true })).toHaveCount(0);
  const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(audit.violations).toEqual([]);
});
