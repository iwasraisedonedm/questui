import { expect, test } from '@playwright/test';

test('fixture tables sort numerically, filter separately, and retain native selection', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/data-workbench/');
  const sortable = page.getByRole('table', { name: 'Sortable latency' });
  await expect(page.getByRole('region', { name: 'Sortable latency table' })).toHaveAttribute('tabindex', '0');
  const sort = sortable.getByRole('button', { name: 'Latency' });
  await sort.press('Enter');
  await sort.press('Enter');
  await expect(sortable.locator('th[aria-sort="descending"]')).toContainText('Latency');
  await expect(sortable.locator('tbody tr').first()).toContainText('API');
  const filterable = page.getByRole('table', { name: 'Filterable services' });
  await page.getByRole('searchbox', { name: 'Filter rows' }).first().fill('Gate');
  await expect(filterable.locator('tbody tr:visible')).toHaveCount(1);
  await expect(sortable.locator('tbody tr:visible')).toHaveCount(2);
  const option = page
    .getByRole('table', { name: 'Selectable services' })
    .getByRole('checkbox', { name: 'Select row api' });
  await option.focus();
  await option.press('Space');
  await expect(option).toBeChecked();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('data disclosure keeps exact escaped values, diff labels, file state, and visible events', async ({ page }) => {
  await page.goto('/data-workbench/');
  const tree = page.getByRole('tree', { name: 'Snapshot structure' });
  await tree.getByRole('treeitem', { name: 'Snapshot', exact: true }).press('ArrowRight');
  await expect(tree.getByRole('treeitem', { name: 'snapshot.json' })).toBeVisible();
  const json = page.getByRole('region', { name: 'Snapshot JSON content' });
  await expect(json).toContainText('<em>fixture only</em>');
  await expect(json.locator('em')).toHaveCount(0);
  await expect(page.getByRole('complementary', { name: '' }).getByText('Gateway')).toBeVisible();
  await expect(page.getByText('Added:', { exact: true })).toBeAttached();
  await expect(page.getByRole('link', { name: /snapshot.json/ })).toHaveAttribute('aria-current', 'page');
  await expect(page.getByText('Loaded snapshot')).toBeVisible();
  await expect(page.getByText(/Elevated latency/)).toBeVisible();
});
