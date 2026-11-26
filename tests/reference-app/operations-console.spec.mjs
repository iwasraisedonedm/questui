import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/operations/');
});

test('service search, empty recovery, and table/tree selection update the inspection panel', async ({ page }) => {
  const rows = page.locator('[data-service-row]');
  await expect(rows).toHaveCount(4);

  const search = page.getByRole('searchbox', { name: 'Filter services' });
  await search.fill('cache');
  await expect(page.locator('[data-service-row]:visible')).toHaveCount(1);
  await expect(page.locator('[data-selected-name]')).toHaveText('edge-router-01');

  await search.fill('no-matching-service');
  await expect(page.locator('[data-empty-services]')).toBeVisible();
  await search.fill('');
  await page.getByRole('button', { name: 'cache-node-us-03', exact: true }).click();
  await expect(page.locator('[data-selected-name]')).toHaveText('cache-node-us-03');
  await expect(page.locator('[data-log-service]')).toHaveText('cache-node-us-03');

  await page.getByRole('treeitem', { name: 'Maintenance' }).click();
  await page.locator('[data-resource-service][data-service-id="ingest-gateway"]').click();
  await expect(page.locator('[data-selected-name]')).toHaveText('ingest-gateway-04');
  await expect(page.locator('[data-selected-region]')).toHaveText('ap-south');
});

test('event severity, all themes, and the confirmed local action behave as documented', async ({ page }) => {
  const events = page.locator('[data-event]');
  await expect(events).toHaveCount(5);

  await page.getByLabel('Severity').selectOption('critical');
  await expect(page.locator('[data-event]:visible')).toHaveCount(1);
  await page.getByLabel('Severity').selectOption('all');
  await expect(page.locator('[data-event]:visible')).toHaveCount(5);

  const themes = ['dark', 'light', 'amber', 'catppuccin', 'everforest', 'gruvbox', 'nord', 'osmium', 'vitesse'];
  for (const theme of themes) {
    await page.getByLabel('Theme').selectOption(theme);
    await expect(page.locator('html')).toHaveAttribute('data-tui-theme', theme);
  }
  await expect(page.locator('[data-selected-name]')).toHaveText('edge-router-01');

  await page.getByText('Node actions', { exact: true }).click();
  await page.getByRole('button', { name: 'Restart selected service' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Run simulated action' }).click();
  await expect(page.locator('[data-action-status]')).toContainText('no service was contacted or changed');
});

test('the console stays within supported viewport widths', async ({ page }) => {
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/operations/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, `unexpected page-level horizontal overflow at ${width}px`).toBe(false);
  }
});
