import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/reference-patterns/#' + id);
  return page.locator('#' + id + ' [data-pattern-frame]');
};
test('contributor combobox commits a real native value and restores trigger', async ({ page }) => {
  const root = await render(page, 'nine-autocomplete-row-demo');
  const trigger = root.locator('[data-emoji-open]');
  await trigger.click();
  const input = root.getByRole('combobox', { name: 'Filter contributor glyph picker' });
  await input.fill('Parker');
  await input.press('ArrowDown');
  await input.press('Enter');
  await expect(root.locator('select')).toHaveValue('▦');
  await expect(trigger).toBeFocused();
});
test('horizontal region scrolls independently without overflowing the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 });
  const root = await render(page, 'nine-scroll-area-horizontal-demo');
  const scroller = root.getByRole('region', { name: 'Scroll snapshots horizontally' });
  const values = await scroller.evaluate((node) => {
    node.scrollLeft = 120;
    return [node.scrollWidth, node.clientWidth, node.scrollLeft, document.documentElement.scrollWidth];
  });
  expect(values[0]).toBeGreaterThan(values[1]);
  expect(values[2]).toBeGreaterThan(0);
  expect(values[3]).toBe(320);
});
test('table skeleton has headers and one live loading status', async ({ page }) => {
  const root = await render(page, 'uiable-skeleton-table');
  await expect(root.getByRole('table')).toHaveAttribute('aria-busy', 'true');
  await expect(root.getByRole('columnheader')).toHaveCount(3);
  await expect(root.getByRole('status')).toHaveText('Loading example table records.');
});
