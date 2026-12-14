import { expect, test } from '@playwright/test';

test('ordinary links navigate through the console and preserve the chosen palette', async ({ page }) => {
  await page.goto('/terminal-field-guide/');
  const palette = page.getByRole('combobox', { name: 'Color scheme' });
  await expect(page.locator('html')).toHaveAttribute('data-tui-theme', 'tokyo-night-dark');
  const transcriptValues = page.locator('.field-transcript dd');
  expect(await transcriptValues.count()).toBeGreaterThan(1);
  expect(
    new Set(await transcriptValues.evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().left))).size,
  ).toBe(1);
  await palette.selectOption('tokyo-night-light');
  await expect(page.locator('html')).toHaveAttribute('data-tui-theme', 'tokyo-night-light');
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
  const views = page.getByRole('navigation', { name: 'Console views' });
  await views.getByRole('link', { name: 'Operations', exact: true }).press('Enter');
  await expect(page).toHaveURL(/field-operations-console/);
  const active = page.getByRole('navigation', { name: 'Console views' }).getByRole('link', { name: 'Operations' });
  await expect(active).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('html')).toHaveAttribute('data-tui-theme', 'tokyo-night-light');
  await expect(page.getByRole('progressbar', { name: 'Completed checks' })).toHaveAttribute('value', '8');
  await page.locator('summary').filter({ hasText: 'Data values' }).press('Enter');
  await expect(page.getByText('Recorded checks per window')).toBeVisible();
});

test('no script retains tablet and mobile navigation and working outline anchors', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 900 },
  });
  try {
    const page = await context.newPage();
    await page.goto('/terminal-field-guide/');
    const rail = page.getByRole('navigation', { name: 'Reference sections' });
    await expect(rail.getByRole('link', { name: 'Reference', exact: true })).toHaveAttribute('aria-current', 'page');
    await rail.locator('summary').filter({ hasText: 'Component library' }).press('Enter');
    await expect(rail.getByRole('link', { name: 'Browse components' })).toBeVisible();
    await page.getByRole('link', { name: 'Keep density readable', exact: true }).press('Enter');
    await expect(page.getByRole('heading', { name: 'Keep density readable' })).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  } finally {
    await context.close();
  }
});
