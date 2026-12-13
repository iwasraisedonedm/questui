import { expect, test } from '@playwright/test';

const preview = (page, id) => page.locator(`[data-pattern-frame="${id}"]`);

test('pending buttons stay disabled, and text-link appearance preserves real navigation', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/reference-patterns/');
    const pending = preview(page, 'button-pending').getByRole('button', { name: 'Generating report' });
    await expect(pending).toBeDisabled();
    await expect(pending).toHaveAttribute('aria-busy', 'true');
    const link = preview(page, 'button-inline-link').getByRole('link', { name: 'read the run guide' });
    await expect(link).toHaveAttribute('href', '/operations-guide/');
    await expect(preview(page, 'uiable-button-copy').locator('[data-copy-value]')).toBeVisible();
  } finally {
    await context.close();
  }
});

test('text and icon buttons use an ordered four-size scale with named square targets', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto('/reference-patterns/');
  const scope = preview(page, 'uiable-button-size');
  const icons = scope.getByRole('link', { name: /^Open guide,/ });
  await expect(icons).toHaveCount(4);
  const sizes = await icons.evaluateAll((elements) => elements.map((el) => [el.offsetWidth, el.offsetHeight]));
  expect(sizes.every(([width, height]) => width >= 24 && width === height)).toBe(true);
  expect(sizes.every(([width], i) => i === 0 || width > sizes[i - 1][0])).toBe(true);
});

test('async feedback is local, prevents duplicate work, and reports completion', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const scope = preview(page, 'uiable-button-contextual-feedback');
  const button = scope.getByRole('button');
  await button.press('Enter');
  await expect(button).toHaveAttribute('aria-busy', 'true');
  await expect(button).toBeDisabled();
  await expect(scope.getByRole('status')).toHaveText('Local example refreshed.');
  await expect(button).toHaveAttribute('data-button-outcome', 'success');
  await expect(button).toHaveAccessibleName('Refresh examples');
  await expect(button).toBeFocused();
});

test('a theme icon retains its name and changes only the controlled scene', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const documentTheme = await page.locator('html').getAttribute('data-tui-theme');
  const scope = preview(page, 'uiable-button-toggle');
  const button = scope.getByRole('button', { name: 'Dark theme' });
  const target = scope.locator('[data-tui-theme]');
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  await button.press('Space');
  await expect(button).toHaveAttribute('aria-pressed', 'false');
  await expect(target).toHaveAttribute('data-tui-theme', 'tokyo-night-light');
  await expect(target).toContainText('Tokyo Night · Day');
  expect(await page.locator('html').getAttribute('data-tui-theme')).toBe(documentTheme);
  await button.press('Enter');
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  await expect(target).toHaveAttribute('data-tui-theme', 'tokyo-night-dark');
});
