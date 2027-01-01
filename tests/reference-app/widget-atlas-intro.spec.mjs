import { expect, test } from '@playwright/test';

const atlas = '/widgets/monochrome-atlas/';

test('atlas intro reflows its diagram and preserves the native plate navigation without JavaScript', async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } });
  try {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(atlas);
      const intro = page.locator('.widget-intro');
      await expect(intro.locator('.widget-intro-diagram--compact')).toBeVisible();
      await expect(intro.locator('.widget-intro-diagram--wide')).toBeHidden();
      await expect(intro.locator('figcaption')).toContainText(
        'Astro and CSS compose them using shared tokens, producing useful HTML with visible state.',
      );
      expect(await intro.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(width);
      const nav = intro.getByRole('navigation', { name: 'Widget plate categories' });
      const category = nav.locator('summary').first();
      await category.focus();
      await page.keyboard.press('Enter');
      const firstPlate = nav.locator('a[href$="/01/"]');
      await expect(firstPlate).toHaveAttribute('href', `${atlas}01/`);
      await expect(firstPlate).toBeVisible();
      await firstPlate.focus();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(`${atlas}01/`);
      await expect(page.locator('.sheet-nav a[aria-current="page"]')).toHaveAttribute('href', `${atlas}01/`);
      expect(await page.locator('.widget-intro').evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(width);
    }
  } finally {
    await page.close();
  }
});

test('wide intro displays the horizontal diagram and keeps its text equivalent in forced colors', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto(atlas);
  const figure = page.locator('.widget-intro-figure');
  await expect(figure.locator('.widget-intro-diagram--wide')).toBeVisible();
  await expect(figure.locator('.widget-intro-diagram--wide')).toHaveAttribute('aria-hidden', 'true');
  await expect(figure.locator('.widget-intro-diagram--compact')).toBeHidden();
  await expect(figure.locator('figcaption')).toBeVisible();
});
