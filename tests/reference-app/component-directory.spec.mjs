import { expect, test } from '@playwright/test';

test('component directory is keyboard-reachable without JavaScript at 320px', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 740 } });
  try {
    const page = await context.newPage();
    await page.goto('/');
    await page.getByRole('link', { name: 'Components', exact: true }).first().click();
    await expect(page).toHaveURL(/\/components\/browse\/$/);
    await expect(page.getByRole('heading', { name: 'Browse components' })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Component families' }).getByRole('link')).toHaveCount(30);
    await expect(page.locator('script')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content', exact: true })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { name: 'Browse components' })).toBeFocused();
    await page.getByRole('link', { name: 'Forms', exact: true }).press('Enter');
    await expect(page).toHaveURL(/\/components\/browse\/forms\/$/);
    await expect(page.getByRole('heading', { name: 'Forms components' })).toBeVisible();
    await expect(page.locator('#component-date-picker input[type="date"]').first()).toBeVisible();
    await page.locator('#component-date-picker').getByRole('link', { name: 'Usage', exact: true }).click();
    await expect(page).toHaveURL(/#usage-date-picker$/);
    await page.getByRole('link', { name: 'View in full catalog' }).click();
    await expect(page).toHaveURL(/\/components\/#forms$/);
    const catalog = await context.request.get('/component-catalog.json');
    expect(catalog.ok()).toBe(true);
    await expect(page.locator('[data-component-preview]')).toHaveCount((await catalog.json()).count);
  } finally {
    await context.close();
  }
});

test('family route loads only its live components and keeps calendar behavior', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 760 });
  await page.goto('/components/browse/forms/#component-date-picker');
  await expect(page.locator('[data-component-preview="data-grid"]')).toHaveCount(0);
  const trigger = page.getByRole('button', { name: 'Choose release date' });
  await trigger.press('Enter');
  await expect(page.getByRole('gridcell', { selected: true }).getByRole('button')).toHaveAttribute(
    'data-tui-date-value',
    '2026-06-15',
  );
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-tui-date-value="2026-06-16"]:focus')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});
