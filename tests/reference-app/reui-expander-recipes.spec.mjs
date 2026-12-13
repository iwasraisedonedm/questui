import { expect, test } from '@playwright/test';
const path = process.env.REUI_EXPANDER_TEST_URL ?? '/reference-variants/';
const f = (page, family, i) => page.locator('[data-variant-frame="reui-' + family + '-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('single expansion belongs to the local instance and opens from keyboard', async ({ page }) => {
  const tile = f(page, 'accordion', 1);
  const items = tile.locator('details');
  await expect(items.first()).toHaveAttribute('open', '');
  await items.nth(1).locator('summary').press('Enter');
  await expect(items.first()).not.toHaveAttribute('open');
  await expect(items.nth(1)).toHaveAttribute('open', '');
  await expect(f(page, 'accordion', 2).locator('details').first()).toHaveAttribute('open', '');
});
test('multiple panels can stay open and a disabled item is not a fake control', async ({ page }) => {
  const plus = f(page, 'accordion', 2);
  await plus.locator('summary').nth(1).press('Enter');
  await expect(plus.locator('details[open]')).toHaveCount(2);
  const disabled = f(page, 'accordion', 5);
  await expect(disabled.getByText('Restricted preferences')).toBeVisible();
  await expect(disabled.locator('summary').filter({ hasText: 'Restricted preferences' })).toHaveCount(0);
});
test('nested grouped panels stay independent of their parents', async ({ page }) => {
  const tile = f(page, 'accordion', 8);
  await tile.locator('summary').filter({ hasText: 'Published preview' }).press('Enter');
  await expect(tile.getByText('Inspect the example page before releasing to production.')).toBeVisible();
  await expect(tile.locator('details[open]')).toHaveCount(2);
});
test('checkboxes and form values survive collapsing a section', async ({ page }) => {
  const settings = f(page, 'collapsible', 2);
  const setting = settings.getByRole('checkbox', { name: 'Build failures' });
  await setting.check();
  await settings.locator('summary').press('Enter');
  await expect(setting).toBeHidden();
  await settings.locator('summary').press('Enter');
  await expect(setting).toBeChecked();
  const fields = f(page, 'collapsible', 5);
  await fields.locator('summary').press('Enter');
  const number = fields.getByRole('spinbutton', { name: 'Unit price' });
  await number.fill('22.50');
  await fields.locator('summary').press('Enter');
  await fields.locator('summary').press('Enter');
  await expect(number).toHaveValue('22.50');
});
test('bottom trigger follows the opened content visually and remains first in DOM', async ({ page }) => {
  const tile = f(page, 'collapsible', 4),
    summary = tile.locator('summary');
  await summary.press('Enter');
  const box = await summary.boundingBox();
  const content = await tile.getByText(/Supporting content is above/).boundingBox();
  expect(box.y).toBeGreaterThan(content.y);
  await expect(tile.locator('details > :first-child')).toHaveJSProperty('tagName', 'SUMMARY');
});
test('native nested folder and local link work without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const folder = f(page, 'collapsible', 10);
    await folder.locator('summary').filter({ hasText: 'components/' }).press('Enter');
    await expect(folder.getByText('Button.astro')).toBeVisible();
    const menu = f(page, 'collapsible', 9);
    await menu.locator('summary').filter({ hasText: 'Workspace sections' }).press('Enter');
    await menu.getByRole('link', { name: 'Design system', exact: true }).press('Enter');
    await expect(menu.getByText('Design system: sample local destination.')).toBeVisible();
  } finally {
    await context.close();
  }
});
