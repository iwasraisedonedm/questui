import { expect, test } from '@playwright/test';
const path = process.env.REUI_POPOVER_TEST_URL ?? '/reference-variants/';
const f = (page, family, i) => page.locator('[data-variant-frame="reui-' + family + '-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('keyboard opens a named panel and Escape restores summary focus', async ({ page }) => {
  const area = f(page, 'popover', 3),
    summary = area.locator('summary');
  await summary.press('Enter');
  await area.getByRole('textbox', { name: 'Width' }).fill('75%');
  await area.getByRole('button', { name: 'Apply dimensions' }).press('Enter');
  await expect(area.getByRole('status')).toContainText('Dimensions applied locally.');
  await page.keyboard.press('Escape');
  await expect(area.locator('details')).not.toHaveAttribute('open');
  await expect(summary).toBeFocused();
});
test('all placement controls stay inside a mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 340, height: 800 });
  const area = f(page, 'popover', 2);
  await area.scrollIntoViewIfNeeded();
  for (const side of ['Top', 'Right', 'Bottom', 'Left']) {
    const card = area.locator('details').filter({ has: page.locator('summary', { hasText: side }) });
    const summary = card.locator('summary');
    await summary.press('Enter');
    await expect(card).toHaveAttribute('data-card-resolved', /top|left|right|bottom/);
    const box = await card.locator('.tui-popover__content').boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(341);
    await summary.press('Escape');
  }
});
test('hover preview opens on pointer, dismisses, and can still be opened by keyboard', async ({ page }) => {
  const area = f(page, 'hover-card', 1),
    summary = area.locator('summary');
  await summary.hover();
  await expect(area.getByRole('heading', { name: 'Workspace preview' })).toBeVisible();
  await page.mouse.move(2, 2);
  await expect(area.locator('details')).not.toHaveAttribute('open');
  await summary.press('Enter');
  await expect(area.getByRole('heading', { name: 'Workspace preview' })).toBeVisible();
});
test('nested popover Escape closes preview before its dialog', async ({ page }) => {
  const area = f(page, 'popover', 5);
  await area.getByRole('button', { name: 'Open preview dialog' }).press('Enter');
  const dialog = area.getByRole('dialog', { name: 'Popover in dialog' });
  const summary = dialog.locator('summary');
  await summary.press('Enter');
  await expect(dialog.locator('details')).toHaveAttribute('open', '');
  await summary.press('Escape');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('details')).not.toHaveAttribute('open');
  await summary.press('Escape');
  await expect(dialog).toBeHidden();
});
test('quick settings update a named range and tour reaches its last step', async ({ page }) => {
  const panel = f(page, 'popover', 10);
  await panel.locator('summary').press('Enter');
  const volume = panel.getByRole('slider', { name: /volume/i });
  await volume.press('Home');
  await expect(panel.locator('output')).toContainText('0%');
  const tour = f(page, 'popover', 11);
  await tour.locator('summary').press('Enter');
  await tour.getByRole('button', { name: 'Next' }).press('Enter');
  await tour.getByRole('button', { name: 'Next' }).press('Enter');
  await expect(tour.getByRole('status')).toHaveText('3 of 3');
  await expect(tour.getByRole('button', { name: 'Next' })).toBeDisabled();
});
test('timestamp and media have useful names without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const p = await context.newPage();
    await p.goto(path, { waitUntil: 'domcontentloaded' });
    const time = f(p, 'hover-card', 7);
    await time.locator('summary').press('Enter');
    await expect(time.locator('time')).toHaveAttribute('datetime', /T/);
    const media = f(p, 'hover-card', 5);
    await media.locator('summary').press('Enter');
    await expect(media.getByRole('img', { name: 'Stylized relay station at night' })).toBeVisible();
  } finally {
    await context.close();
  }
});
