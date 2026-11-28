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
  await expect(count).toHaveText('6 of 6 services');
  await search.fill('Data Systems');
  await status.selectOption('healthy');
  await expect(count).toHaveText('1 of 6 services');
  await expect(page.getByRole('list', { name: 'Service records' }).getByRole('listitem')).toHaveCount(1);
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
  await expect(count).toHaveText('1 of 6 services');

  await search.fill('not a matching service');
  await expect(count).toHaveText('No services match these filters.');
  await page.getByRole('button', { name: 'Clear filters' }).press('Enter');
  await expect(search).toBeFocused();
  await expect(count).toHaveText('6 of 6 services');
  await expect(page).toHaveURL(inventory);
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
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
    await expect(page.getByRole('list', { name: 'Service records' }).getByRole('listitem')).toHaveCount(6);
    await page.getByRole('link', { name: 'View record: Cache mirror' }).press('Enter');
    await expect(page).toHaveURL(inventory + 'cache-mirror/');
    await expect(page.getByText('Not reported', { exact: true })).toHaveCount(2);
    await expect(page.getByText('Unknown', { exact: true })).toBeVisible();
    await page.getByRole('link', { name: 'All services' }).press('Enter');
    await expect(page).toHaveURL(inventory);
  } finally {
    await page.close();
  }
});
