import { expect, test } from '@playwright/test';
const path = process.env.REUI_LAYOUT_ITEM_TEST_URL ?? '/reference-variants/';
const f = (page, family, i) => page.locator('[data-variant-frame="reui-' + family + '-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('carousel arrow and dot controls navigate local images', async ({ page }) => {
  const carousel = f(page, 'carousel', 1);
  await carousel.getByRole('button', { name: 'Next slide' }).press('Enter');
  await expect(carousel.locator('[data-carousel-position]')).toContainText('Slide 2');
  const dots = f(page, 'carousel', 11);
  await dots.getByRole('button', { name: 'Show Amber tower' }).press('Enter');
  await expect(dots.getByRole('button', { name: 'Show Amber tower' })).toHaveAttribute('aria-current', 'true');
});
test('carousel uses labeled thumbnails and explicit autoplay controls', async ({ page }) => {
  const thumb = f(page, 'carousel', 9);
  await thumb.getByRole('button', { name: /Forest signal/ }).press('Enter');
  await expect(thumb.getByRole('button', { name: /Forest signal/ })).toHaveAttribute('aria-current', 'true');
  const auto = f(page, 'carousel', 5);
  await auto.getByRole('button', { name: 'Play slides' }).press('Enter');
  await expect(auto.getByRole('button', { name: 'Pause slides' })).toHaveAttribute('aria-pressed', 'true');
  await auto.getByRole('button', { name: 'Pause slides' }).press('Enter');
  await expect(auto.getByRole('button', { name: 'Play slides' })).toHaveAttribute('aria-pressed', 'false');
});
test('vertical tabs support arrows and segmented tabs expose real active panels', async ({ page }) => {
  const vertical = f(page, 'tabs', 3);
  await expect(vertical.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical');
  await vertical.getByRole('tab', { name: 'Overview' }).press('ArrowDown');
  await expect(vertical.getByRole('tab', { name: 'Details' })).toBeFocused();
  await expect(vertical.getByRole('tabpanel', { name: 'Details' })).toContainText('Read the local design');
  const segmented = f(page, 'tabs', 9);
  await segmented.getByRole('tab', { name: 'Activity' }).press('Enter');
  await expect(segmented.getByRole('tabpanel', { name: 'Activity' })).toBeVisible();
});
test('splitters expose keyboard-adjustable dimensions and independent nested handles', async ({ page }) => {
  const tracking = f(page, 'resizable', 10),
    grip = tracking.getByRole('separator');
  await grip.press('ArrowRight');
  await expect(grip).toHaveAttribute('aria-valuenow', '50');
  await expect(tracking.getByRole('status')).toHaveText('First panel 50%');
  const three = f(page, 'resizable', 9);
  const nested = three.getByRole('separator', { name: 'Resize nested panels' }),
    root = three.getByRole('separator', { name: 'Resize between first and second panel' });
  await nested.press('End');
  await expect(nested).toHaveAttribute('aria-valuenow', '75');
  await expect(root).toHaveAttribute('aria-valuenow', '45');
  await expect(three.getByRole('region', { name: 'Third panel' })).toBeVisible();
});
test('item actions and marker local links never leave the sample', async ({ page }) => {
  const follow = f(page, 'item', 3),
    first = follow.getByRole('button', { name: 'Follow' }).first();
  await first.press('Enter');
  await expect(follow.getByRole('button', { name: 'Unfollow' })).toHaveAttribute('aria-pressed', 'true');
  await expect(follow.getByRole('status')).toContainText('Lee Tang selected locally.');
  const marker = f(page, 'marker', 6);
  await marker.getByRole('link', { name: 'Read sample reference' }).press('Enter');
  await expect(marker.getByText('Read sample reference: local sample details.')).toBeVisible();
});
test('marker logs and file rows expose meaningful labels with no script', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    await expect(f(page, 'marker', 5).getByText('src/Header.astro')).toBeVisible();
    const files = f(page, 'item', 6);
    await files.getByRole('link', { name: 'Tokens.css' }).press('Enter');
    await expect(files.getByText('Tokens.css: local sample details.')).toBeVisible();
  } finally {
    await context.close();
  }
});
