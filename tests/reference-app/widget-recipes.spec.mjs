import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { widgetBatches } from '../../packages/widgets/src/catalog.mjs';

test('all batches preview ten recipes, with no document overflow at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto('/widgets/');
  await expect(page.locator('[data-flagship] h2')).toHaveCount(widgetBatches.length);
  for (const { id, entries } of widgetBatches) {
    await page.goto('/widgets/' + id + '/');
    await expect(page.locator('[data-flagship] h2')).toHaveCount(10);
    for (const { slug, title } of entries) {
      const entry = page.locator('#' + slug);
      await expect(entry.getByRole('heading', { name: title, exact: true })).toBeVisible();
      await expect(entry.locator('details summary').filter({ hasText: 'Install ' + title })).toHaveCount(1);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test('widget recipe inherits palettes and exposes its source and dependency map by keyboard', async ({ page }) => {
  await page.goto('/widgets/01/');
  await expect(page.locator('html')).toHaveAttribute('data-tui-theme', 'tokyo-night-dark');
  await page.getByRole('combobox', { name: 'Site palette', exact: true }).selectOption('rose-pine-dawn');
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
  const entry = page.locator('#service-health-panel');
  await entry.getByText('Dependency map', { exact: true }).press('Enter');
  await entry.getByText('Nodes and connections', { exact: true }).press('Enter');
  await expect(entry.getByText('Gateway → Queue worker', { exact: true })).toBeVisible();
  await entry.getByText('Install Service Health', { exact: true }).press('Enter');
  await expect(entry.getByRole('link', { name: 'View widget source and dependencies' })).toHaveAttribute(
    'href',
    '/r/widget-service-health-panel.json',
  );
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
});
