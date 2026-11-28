import { expect, test } from '@playwright/test';
import tokens from '../../packages/ui/src/design-tokens.json' with { type: 'json' };

const inventory = '/flagships/infrastructure/services/';

test('Tokyo Night defaults sitewide and the family picker retains explicit choices', async ({ page }) => {
  await page.goto(inventory);
  const html = page.locator('html');
  const picker = page.getByRole('combobox', { name: 'Site palette', exact: true });
  const color = (node) => node.evaluate((el) => getComputedStyle(el).getPropertyValue('--tui-bg').trim());
  await expect(html).toHaveAttribute('data-tui-theme', tokens.defaultTheme);
  expect(await color(page.locator('main'))).toBe('#1a1b26');
  await expect(picker.locator('optgroup[label="Tokyo Night"] option')).toHaveCount(4);
  await expect(picker.locator('optgroup[label="Catppuccin"] option')).toHaveCount(4);
  await expect(picker.locator('optgroup[label="Rosé Pine"] option')).toHaveCount(3);
  expect(await picker.locator('option').evaluateAll((options) => options.map((option) => option.value).sort())).toEqual(
    [...tokens.themes].sort(),
  );
  for (const id of ['rose-pine-dawn', 'catppuccin-frappe', 'tokyo-night-storm', 'dark']) {
    await picker.selectOption(id);
    await expect(html).toHaveCSS('color-scheme', tokens.lightThemes.includes(id) ? 'light' : 'dark');
    expect(await color(page.locator('main'))).toBe(tokens.palettes[id].bg);
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', tokens.palettes[id].bg);
  }
  await picker.selectOption('catppuccin-latte');
  await page.getByRole('link', { name: 'View record: Event ingest' }).click();
  await expect(html).toHaveCSS('color-scheme', 'light');
  await expect(picker).toHaveValue('catppuccin-latte');
  await page.goto('/operations/');
  await expect(page.getByRole('combobox', { name: 'Theme', exact: true })).toHaveValue('catppuccin-latte');
  await page.getByRole('combobox', { name: 'Theme', exact: true }).selectOption('rose-pine');
  await page.goto('/');
  await expect(picker).toHaveValue('rose-pine');
});

test('script-free directory and inventory retain the Tokyo Night default', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    for (const route of ['/components/browse/', inventory]) {
      await page.goto(route);
      await expect(page.locator('html')).toHaveAttribute('data-tui-theme', tokens.defaultTheme);
      await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(26, 27, 38)');
    }
    await expect(page.getByRole('combobox', { name: 'Site palette', exact: true })).toHaveCount(0);
  } finally {
    await page.close();
  }
});
