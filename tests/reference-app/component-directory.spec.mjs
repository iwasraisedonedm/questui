import { expect, test } from '@playwright/test';

test('component directory is keyboard-reachable without JavaScript at 320px', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 740 } });
  try {
    const page = await context.newPage();
    await page.goto('/components/browse/');
    await expect(page.getByRole('heading', { name: 'Browse components' })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Component categories' }).getByRole('link')).toHaveCount(7);
    await expect(page.getByRole('combobox', { name: 'Color scheme', exact: true })).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content', exact: true })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { name: 'Browse components' })).toBeFocused();
    await page.getByRole('link', { name: /Forms & workflows/ }).press('Enter');
    await expect(page).toHaveURL(/\/components\/browse\/forms-workflows\/$/);
    await expect(page.getByRole('heading', { name: 'Forms & workflows' })).toBeVisible();
    await expect(page.locator('#component-date-picker input[type="date"]').first()).toBeVisible();
    await page.locator('#component-date-picker').getByRole('link', { name: 'Usage', exact: true }).click();
    await expect(page).toHaveURL(/#usage-date-picker$/);
    await page.getByRole('link', { name: 'Component directory' }).click();
    await expect(page).toHaveURL(/\/components\/#forms-workflows$/);
    await expect(page.getByRole('heading', { name: 'Component categories' })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Component categories' }).getByRole('link')).toHaveCount(7);
  } finally {
    await context.close();
  }
});

test('main category route loads its live components and keeps calendar behavior', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 760 });
  await page.goto('/components/browse/forms-workflows/#component-date-picker');
  await expect(page.locator('[data-component-preview="data-grid"]')).toHaveCount(0);
  const datePicker = page.locator('#component-date-picker');
  const trigger = datePicker.getByRole('button', { name: 'Choose release date' });
  await trigger.press('Enter');
  await expect(datePicker.getByRole('gridcell', { selected: true }).getByRole('button')).toHaveAttribute(
    'data-tui-date-value',
    '2026-06-15',
  );
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-tui-date-value="2026-06-16"]:focus')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});

test('catalog entries expose copyable Astro usage and the shipped SVG component source', async ({ page }) => {
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/components/browse/graphics-terminal/');

  const entry = page.locator('[data-component-entry="flowchart"]');
  const usage = entry.locator('#usage-code-flowchart code');
  await expect(usage).toContainText("from '@questicles/questui'");
  await expect(usage).toContainText("import '@questicles/questui/styles.css'");
  await page.getByRole('combobox', { name: 'Color scheme', exact: true }).selectOption('arc-light');
  await expect(usage).toContainText('data-tui-theme="arc-light"');
  await entry.getByText('Complete Astro usage', { exact: true }).click();
  await entry.getByRole('button', { name: 'Copy Astro example' }).click();
  await expect(entry.locator('[data-copy-status]')).toHaveText('Code copied.');
  const usageClipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(usageClipboard).toContain("import '@questicles/questui/styles.css'");
  expect(usageClipboard).toContain('data-tui-theme="arc-light"');

  const source = entry.locator('#source-code-flowchart code');
  await entry.getByText('Astro component source', { exact: true }).click();
  await expect(source).toContainText('<svg');
  await entry.getByRole('button', { name: 'Copy .astro source' }).click();
  await expect(entry.locator('[data-copy-status]')).toHaveText('Code copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('<svg');

  await page.goto('/components/browse/interface/');
  const button = page.locator('[data-component-entry="button"]');
  const buttonSource = button.locator('#source-code-button code');
  await button.getByText('Astro component source', { exact: true }).click();
  await expect(buttonSource).toContainText('<style>');
  await button.getByRole('button', { name: 'Copy .astro source' }).click();
  await expect(button.locator('[data-copy-status]')).toHaveText('Code copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('<style>');
});

test('main collection links connect components, the atlas, and the combined catalog', async ({ page }) => {
  await page.goto('/components/browse/');
  let collections = page.getByRole('navigation', { name: 'Main collections' });
  await collections.getByRole('link', { name: '180 diagram atlas' }).click();
  await expect(page).toHaveURL(/\/widgets\/monochrome-atlas\/$/);

  collections = page.getByRole('navigation', { name: 'Main collections' });
  await collections.getByRole('link', { name: 'Components' }).click();
  await expect(page).toHaveURL(/\/components\/browse\/$/);

  collections = page.getByRole('navigation', { name: 'Main collections' });
  await collections.getByRole('link', { name: 'Catalog' }).click();
  await expect(page).toHaveURL(/\/catalog\/$/);
  await expect(page.getByRole('link', { name: 'Astro components' })).toHaveAttribute('href', '/components/browse/');
  await expect(page.getByRole('link', { name: 'Monochrome diagram atlas' })).toHaveAttribute(
    'href',
    '/widgets/monochrome-atlas/',
  );
});
