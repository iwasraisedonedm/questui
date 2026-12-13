import { expect, test } from '@playwright/test';
const plot = (page) => page.locator('[data-chart-gallery-preview]');
test('nested allocations drill down and restore keyboard focus on Back', async ({ page }) => {
  await page.goto('/chart-gallery/treemap-drilldown/');
  const root = plot(page),
    runtime = root.getByRole('button', { name: /Runtime:/ });
  await runtime.focus();
  await page.keyboard.press('Enter');
  await expect(root.locator('[data-path]')).toHaveText('Cloud costs / Runtime');
  await root.getByRole('button', { name: /Compute:/ }).click();
  await expect(root.locator('[data-path]')).toHaveText('Cloud costs / Runtime / Compute');
  await root.getByRole('button', { name: 'Back one level' }).click();
  await expect(root.getByRole('button', { name: /Compute:/ })).toBeFocused();
});
test('flat portfolio tiles have proportional area and an exact tooltip', async ({ page }) => {
  await page.goto('/chart-gallery/treemap-portfolio/');
  const root = plot(page);
  const tiles = await root
    .locator('[data-tile]')
    .evaluateAll((ns) =>
      ns.map((e) => [Number(e.dataset.share), (parseFloat(e.style.width) * parseFloat(e.style.height)) / 10000]),
    );
  expect(tiles).toHaveLength(5);
  for (const [value, area] of tiles) expect(area).toBeCloseTo(value, 5);
  await root.getByRole('button', { name: /Index:/ }).focus();
  await expect(root.getByRole('status')).toContainText('38% of Portfolio');
});
