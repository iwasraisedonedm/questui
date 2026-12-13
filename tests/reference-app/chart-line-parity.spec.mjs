import { test, expect } from '@playwright/test';

test('brushing redraws the linked view from the same time interval', async ({ page }) => {
  await page.goto('/chart-gallery/line-linked-brush/');
  const root = page.locator('[data-chart-gallery-preview]');
  const detail = root.locator('svg[data-panel="1"]');
  const old = await detail.locator('[data-main-trace]').getAttribute('d');
  await root.getByLabel('Start handle').focus();
  await page.keyboard.press('ArrowRight');
  await expect(detail.locator('[data-min-date]')).toHaveText('Dec 05');
  await expect(detail.locator('[data-main-trace]')).not.toHaveAttribute('d', old);
  await expect(root.getByRole('status')).toHaveText(/Selected Dec 05/);
});

test('manual projection updates two future values without changing observations', async ({ page }) => {
  await page.goto('/chart-gallery/line-projection-manual/');
  const root = page.locator('[data-chart-gallery-preview]');
  const projected = root.locator('svg [data-projected]');
  const old = await projected.getAttribute('d');
  await root.getByRole('spinbutton', { name: 'Projection increase per day' }).fill('8');
  await expect(root.getByRole('status')).toHaveText('Projected values: 77 and 85 jobs.');
  await expect(projected).not.toHaveAttribute('d', old);
  await root.getByText('View exact data').click();
  await expect(root.getByRole('table')).toContainText('69');
});

test('synchronized line panels highlight a single shared date', async ({ page }) => {
  await page.goto('/chart-gallery/line-synced/');
  const root = page.locator('[data-chart-gallery-preview]');
  await root.getByLabel('Inspect date').selectOption('3');
  const marks = await root
    .locator('svg [data-highlight]')
    .evaluateAll((nodes) => nodes.map((e) => e.getAttribute('d')));
  expect(marks[0]).toEqual(marks[1]);
  await expect(root.getByRole('status')).toHaveText('Dec 06: 48 jobs and 56 tests.');
});

test('large-data exact values reflect the selected sample window', async ({ page }) => {
  await page.goto('/chart-gallery/line-large-data/');
  const root = page.locator('[data-chart-gallery-preview]');
  await root.getByLabel('First sample').focus();
  await page.keyboard.press('End');
  await expect(root.getByRole('status')).toHaveText(/Sample 961 to Sample 1024/);
  await root.getByText('View exact data').click();
  await expect(root.getByRole('table')).toContainText('Sample 1024');
});
