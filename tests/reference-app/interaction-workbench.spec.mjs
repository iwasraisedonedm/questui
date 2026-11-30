import { expect, test } from '@playwright/test';

test('native sliders and the palette shortcut update the same named values', async ({ page }) => {
  await page.goto('/interaction-workbench/');
  const channels = page.getByRole('group', { name: 'HSL channels' });
  const hue = channels.getByRole('slider', { name: 'Hue' });
  const saturation = channels.getByRole('slider', { name: 'Saturation' });
  const lightness = channels.getByRole('slider', { name: 'Lightness' });
  await hue.press('ArrowRight');
  await expect(hue).toHaveAttribute('aria-valuetext', '219°');
  await channels.locator('[data-sample-s="25"][data-sample-l="75"]').click();
  await expect(saturation).toHaveValue('25');
  await expect(lightness).toHaveValue('75');
  const hex = page.getByRole('textbox', { name: 'Hex value' });
  await hex.fill('#0AB');
  expect(await hex.evaluate((input) => input.validity.patternMismatch)).toBe(true);
  await hex.fill('#2497BC');
  expect(await hex.evaluate((input) => input.validity.valid)).toBe(true);
});

test('the range grid roves focus, skips unavailable dates and keeps typed inputs authoritative', async ({ page }) => {
  await page.goto('/blocks/aria-scheduling-window/');
  const grid = page.getByRole('grid', { name: 'December 2026' });
  await expect(grid.locator('button[tabindex="0"]')).toHaveCount(1);
  const ninth = grid.getByRole('button', { name: /December 9, 2026/ });
  const eleventh = grid.getByRole('button', { name: /December 11, 2026/ });
  await ninth.focus();
  await page.keyboard.press('ArrowRight');
  await expect(eleventh).toBeFocused();
  await eleventh.press('Enter');
  await expect(page.getByLabel('Start date')).toHaveValue('2026-12-11');
  await page.keyboard.press('ArrowLeft');
  await expect(ninth).toBeFocused();
  await ninth.press('Space');
  await expect(page.getByLabel('Start date')).toHaveValue('2026-12-09');
  await expect(page.getByLabel('End date')).toHaveValue('2026-12-11');
  await expect(grid.getByRole('gridcell', { selected: true })).toHaveCount(2);
  await page.getByLabel('End date').fill('2026-12-04');
  await expect(page.getByLabel('End date')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByText('End date must not precede start date.')).toBeVisible();
});

test('the native fallback retains selection, dates and the expanded current branch', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 850 },
  });
  try {
    const page = await context.newPage();
    await page.goto('/interaction-workbench/');
    await expect(
      page
        .getByRole('navigation', { name: 'Reference library navigation' })
        .getByRole('link', { name: 'Interaction workbench' }),
    ).toHaveAttribute('aria-current', 'page');
    await expect(page.getByRole('checkbox', { name: 'Select Release manifest' })).toBeChecked();
    await page.getByRole('checkbox', { name: 'Select Review packet' }).press('Space');
    await expect(page.getByRole('checkbox', { name: 'Select Review packet' })).toBeChecked();
    await expect(page.getByRole('checkbox', { name: 'Select Archived proof' })).toBeDisabled();
    await expect(page.getByLabel('Start date')).toBeVisible();
    await expect(page.getByRole('table', { name: 'December 2026' })).toBeVisible();
    await expect(page.getByRole('grid')).toHaveCount(0);
    await expect(page.getByRole('slider', { name: 'Hue', exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  } finally {
    await context.close();
  }
});
