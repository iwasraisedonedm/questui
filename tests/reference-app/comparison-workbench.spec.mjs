import { expect, test } from '@playwright/test';

test('a keyboard-adjusted reveal updates the comparison and preserves both image descriptions', async ({ page }) => {
  await page.goto('/comparison-workbench/');
  const reveal = page.getByRole('slider', { name: 'Route comparison: Direct route reveal' });
  await expect(reveal).toHaveAttribute('aria-valuetext', '41% Direct route');
  await reveal.press('End');
  await expect(reveal).toHaveAttribute('aria-valuetext', '100% Direct route');
  await expect(page.locator('[data-compare-images]')).toHaveCSS('--tui-compare-reveal', '100%');
  await reveal.press('Home');
  await expect(reveal).toHaveAttribute('aria-valuetext', '0% Direct route');
  await expect(page.getByRole('img', { name: /Intake sends work/ })).toHaveCount(1);
  await expect(page.getByRole('img', { name: /Intake routes work/ })).toHaveCount(1);
});

test('nested disclosure keeps branch state and uses native table semantics', async ({ page }) => {
  await page.goto('/comparison-workbench/');
  const table = page.getByRole('table', { name: 'Review evidence' });
  const routing = table.getByRole('button', { name: 'Toggle Routing' });
  const review = table.getByRole('button', { name: 'Toggle Review gate' });
  const confirmation = table.getByRole('rowheader', { name: /Owner confirmation/ });
  await expect(confirmation).toHaveCount(0);
  await review.press('Enter');
  await expect(confirmation).toBeVisible();
  await routing.press('Space');
  await expect(review).toHaveCount(0);
  await expect(confirmation).toHaveCount(0);
  await routing.press('Enter');
  await expect(review).toHaveAttribute('aria-expanded', 'true');
  await expect(confirmation).toBeVisible();
  await expect(table.getByRole('columnheader', { name: 'Checks' })).toBeVisible();
});

test('the display dial follows only its own native range, including form reset', async ({ page }) => {
  await page.goto('/comparison-workbench/');
  const dial = page.getByRole('slider', { name: 'Review threshold', exact: true });
  const range = page.getByRole('slider', { name: 'Route comparison: Direct route reveal' });
  await expect(dial).toHaveValue('70');
  await dial.press('ArrowRight');
  await expect(dial).toHaveValue('71');
  await expect(page.locator('[data-tui-slider-output]')).toHaveText('71%');
  await expect(page.locator('[data-tui-dial-arc]')).toHaveAttribute('stroke-dasharray', '71 100');
  await expect(range).toHaveValue('41');
  await page.getByRole('button', { name: 'Reset example' }).press('Enter');
  await expect(page.locator('[data-tui-slider-output]')).toHaveText('70%');
  await expect(page.getByRole('listbox', { name: 'Evidence view' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Review owner' })).toHaveAccessibleDescription('Sample value only.');
});

test('no scripts leaves both complete images, all tree rows and native form controls', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 900 },
  });
  try {
    const page = await context.newPage();
    await page.goto('/comparison-workbench/');
    await expect(page.locator('[data-compare-images] img')).toHaveCount(2);
    await expect(page.locator('[data-compare-images]').getByText('Direct route', { exact: true })).toBeVisible();
    await expect(page.locator('[data-compare-images]').getByText('Reviewed route', { exact: true })).toBeVisible();
    await expect(page.getByRole('rowheader', { name: /Owner confirmation/ })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Toggle Routing' })).toHaveCount(0);
    await expect(page.getByRole('slider', { name: 'Review threshold' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  } finally {
    await context.close();
  }
});
