import { expect, test } from '@playwright/test';

const preview = (page, id) => page.locator(`[data-pattern-frame="${id}"]`);

test('pending buttons stay disabled, and text-link appearance preserves real navigation', async ({ browser, baseURL }) => {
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
  const sizes = await icons.evaluateAll(elements => elements.map(el => [el.offsetWidth, el.offsetHeight]));
  expect(sizes.every(([width, height]) => width >= 24 && width === height)).toBe(true);
  expect(sizes.every(([width], i) => i === 0 || width > sizes[i - 1][0])).toBe(true);
});
