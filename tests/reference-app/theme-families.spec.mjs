import { expect, test } from '@playwright/test';
import tokens from '../../packages/ui/src/design-tokens.json' with { type: 'json' };

test('Nord defaults sitewide and the family picker retains explicit choices', async ({ page }) => {
  await page.goto('/components/browse/');
  const html = page.locator('html');
  const picker = page.getByRole('combobox', { name: 'Color scheme', exact: true });
  const color = (node) => node.evaluate((el) => getComputedStyle(el).getPropertyValue('--tui-bg').trim());
  await expect(html).toHaveAttribute('data-tui-theme', tokens.defaultTheme);
  expect(await color(page.locator('main'))).toBe('#2e3440');
  await expect(picker.locator('optgroup[label="Nord"] option')).toHaveCount(2);
  await expect(picker.locator('optgroup[label="Arc"] option')).toHaveCount(2);
  await expect(picker.locator('optgroup[label="Everforest"] option')).toHaveCount(2);
  await expect(picker.locator('optgroup[label="Gruvbox"] option')).toHaveCount(2);
  await expect(picker.locator('optgroup[label="Tokyo Night"] option')).toHaveCount(4);
  await expect(picker.locator('optgroup[label="Catppuccin"] option')).toHaveCount(4);
  await expect(picker.locator('optgroup[label="Rosé Pine"] option')).toHaveCount(3);
  expect(await picker.locator('option').evaluateAll((options) => options.map((option) => option.value).sort())).toEqual(
    [...tokens.themes].sort(),
  );
  for (const id of tokens.themes) {
    await picker.selectOption(id);
    await expect(html).toHaveCSS('color-scheme', tokens.lightThemes.includes(id) ? 'light' : 'dark');
    expect(await color(page.locator('main'))).toBe(tokens.palettes[id].bg);
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', tokens.palettes[id].bg);
  }
});

test('site themes follow the visitor across component and atlas routes', async ({ page }) => {
  await page.goto('/components/browse/');
  await page.getByRole('combobox', { name: 'Color scheme', exact: true }).selectOption('arc-light');
  for (const route of [
    '/components/browse/graphics-terminal/',
    '/widgets/monochrome-atlas/',
    '/widgets/monochrome-atlas/01/',
    '/catalog/',
  ]) {
    await page.goto(route);
    await expect(page.locator('html')).toHaveAttribute('data-tui-theme', 'arc-light');
    await expect(page.getByRole('combobox', { name: 'Color scheme', exact: true })).toHaveValue('arc-light');
    await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
    expect(await page.locator('html').evaluate((el) => getComputedStyle(el).getPropertyValue('--tui-bg').trim())).toBe(
      tokens.palettes['arc-light'].bg,
    );
  }
});

test('component and atlas pages keep the Nord default without JavaScript', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    for (const route of [
      '/components/browse/',
      '/components/browse/graphics-terminal/',
      '/widgets/monochrome-atlas/',
      '/widgets/monochrome-atlas/01/',
      '/catalog/',
    ]) {
      await page.goto(route);
      await expect(page.locator('html')).toHaveAttribute('data-tui-theme', tokens.defaultTheme);
      await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(46, 52, 64)');
    }
    await expect(page.getByRole('combobox', { name: 'Color scheme', exact: true })).toHaveCount(0);
  } finally {
    await page.close();
  }
});
