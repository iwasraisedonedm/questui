import { expect, test } from '@playwright/test';
const path = process.env.REUI_VISUAL_TEST_URL ?? '/reference-variants/';
const f = (page, family, i) => page.locator('[data-variant-frame="reui-' + family + '-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('every skeleton has exactly one loading status and no fake controls', async ({ page }) => {
  for (let i = 1; i <= 10; i++) {
    const frame = f(page, 'skeleton', i);
    await expect(frame.getByRole('status')).toHaveCount(1);
    await expect(frame.getByRole('status')).toContainText('Loading');
    await expect(frame.getByRole('button')).toHaveCount(0);
  }
  await expect(f(page, 'skeleton', 5).getByRole('table')).toHaveCount(0);
});
test('layout recipes show distinct cards, table rows, and alternating messages', async ({ page }) => {
  await expect(f(page, 'skeleton', 5).locator('.mock-row')).toHaveCount(4);
  await expect(f(page, 'skeleton', 8).locator('.mock-card')).toHaveCount(4);
  await expect(f(page, 'skeleton', 10).locator('.message-out')).toHaveCount(1);
});
test('icon sizes have distinct dimensions and decorative artwork is not announced', async ({ page }) => {
  const frame = f(page, 'icon-stack', 2);
  await expect(frame.getByRole('img')).toHaveCount(0);
  const widths = await frame
    .locator('[data-stack-size]')
    .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().width));
  expect(widths[0]).toBeLessThan(widths[1]);
  expect(widths[1]).toBeLessThan(widths[2]);
  const colors = f(page, 'icon-stack', 3);
  await expect(colors.locator('[data-stack-tone="warning"]')).toBeVisible();
  await expect(colors.getByText('Caution')).toBeVisible();
});
test('badged artwork and state links carry usable text', async ({ page }) => {
  await expect(f(page, 'icon-stack', 4).getByText('3 packages')).toBeVisible();
  const frame = f(page, 'icon-stack', 5);
  await expect(frame.getByRole('heading', { name: 'Workspace is ready' })).toBeVisible();
  await frame.getByRole('link', { name: 'Add a sample' }).press('Enter');
  await expect(frame.getByText(/No package was installed/)).toBeVisible();
});
test('media item link works without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const frame = f(page, 'icon-stack', 6);
    await frame.getByRole('link', { name: 'Open package notes' }).press('Enter');
    await expect(frame.getByText(/Sample usage notes/)).toBeVisible();
  } finally {
    await context.close();
  }
});
