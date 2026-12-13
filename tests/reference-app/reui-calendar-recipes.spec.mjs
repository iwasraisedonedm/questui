import { expect, test } from '@playwright/test';
const path = process.env.REUI_CALENDAR_TEST_URL ?? '/reference-variants/';
const f = (page, n, family = 'calendar') => page.locator('[data-variant-frame="reui-' + family + '-' + n + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('multi-day and disabled day examples have native form semantics', async ({ page }) => {
  const multi = f(page, 4);
  await expect(multi.locator('input[type=checkbox]:checked')).toHaveCount(3);
  await multi.locator('input[value="2026-10-18"]').check();
  await expect(multi.locator('input[type=checkbox]:checked')).toHaveCount(4);
  const disabled = f(page, 3);
  await expect(disabled.locator('[data-tui-date-value="2026-10-15"]')).toBeDisabled();
});
test('range presets and second-month selection reach the canonical range fields', async ({ page }) => {
  const preset = f(page, 16);
  await preset.getByRole('button', { name: 'Next sample week' }).press('Enter');
  await expect(preset.getByLabel('Start date')).toHaveValue('2026-10-19');
  await expect(preset.getByLabel('End date')).toHaveValue('2026-10-25');
  const pair = f(page, 21);
  await pair.locator('.range-endpoint input[value="2026-11-04"]').check();
  await expect(pair.getByLabel('End date')).toHaveValue('2026-11-04');
});
test('week numbers, daily prices, and localized headings are represented', async ({ page }) => {
  await expect(f(page, 10).getByRole('columnheader', { name: 'Wk', exact: true })).toBeVisible();
  await expect(f(page, 17).getByRole('button', { name: /98 dollars/ })).toBeVisible();
  await expect(f(page, 23).locator('[data-persian-grid]')).toHaveAttribute('dir', 'rtl');
});
test('current month and sample today controls navigate after a month change', async ({ page }) => {
  const area = f(page, 12);
  await area.getByRole('button', { name: 'Next month' }).press('Enter');
  await expect(area.locator('[data-month-label]')).toContainText('November');
  await area.getByRole('button', { name: 'Select sample today' }).press('Enter');
  await expect(area.locator('[data-month-label]')).toContainText('October');
  await expect(area.locator('input[value="2026-10-14"]')).toBeChecked();
});
test('event view controls switch the visible semantic calendar', async ({ page }) => {
  const views = f(page, 1, 'event-calendar');
  await views.getByRole('radio', { name: 'week' }).check();
  await expect(views.locator('[data-event-panel=week]')).toBeVisible();
  await expect(views.locator('[data-event-panel=month]')).toBeHidden();
  await expect(views.locator('[data-event-panel=week]').getByText('Design review')).toBeVisible();
});
test('event form keeps state local and keyboard booking has a two-slot alternative', async ({ page }) => {
  const event = f(page, 3, 'event-calendar');
  await event.getByRole('button', { name: 'New sample event' }).press('Enter');
  await event.getByRole('textbox', { name: 'Event title' }).fill('Demo review');
  await event.getByRole('button', { name: 'Add sample event' }).press('Enter');
  await expect(event.getByRole('list', { name: 'Locally added sample events' })).toContainText('Demo review');
  const book = f(page, 5, 'event-calendar');
  await book.getByRole('button', { name: '09:00' }).press('Enter');
  await book.getByRole('button', { name: '10:00' }).press('Enter');
  await expect(book.locator('[data-calendar-result]')).toContainText('09:00 to 10:00');
  await expect(book.getByRole('button', { name: '09:30' })).toHaveAttribute('aria-pressed', 'true');
});
test('calendar input and event lists remain useful without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const p = await context.newPage();
    await p.goto(path, { waitUntil: 'domcontentloaded' });
    await expect(f(p, 1).getByRole('table')).toBeVisible();
    await expect(f(p, 4, 'event-calendar').getByRole('list', { name: 'Event categories' })).toContainText('Validation');
  } finally {
    await context.close();
  }
});
