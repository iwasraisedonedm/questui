import { expect, test } from '@playwright/test';
const path = process.env.REUI_TEMPORAL_TEST_URL ?? '/reference-variants/';
const f = (page, family, i) => page.locator('[data-variant-frame="reui-' + family + '-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('native time fields accept typed values and preserve precision', async ({ page }) => {
  const area = f(page, 'time-picker', 3),
    input = area.locator('input[type=time]');
  await expect(input).toHaveAttribute('step', '300');
  await input.fill('09:05');
  await expect(area.getByRole('status')).toHaveText('Selected: 09:05');
  const clock = f(page, 'time-picker', 4);
  await clock.getByRole('combobox', { name: 'Seconds' }).selectOption('10');
  await expect(clock.getByRole('status')).toHaveText('02:25:10 PM');
});
test('availability uses disabled slots and time ranges keep native validation', async ({ page }) => {
  const slots = f(page, 'time-picker', 7);
  await expect(slots.getByRole('radio', { name: /10:00/ })).toBeDisabled();
  await slots.getByRole('radio', { name: '10:30', exact: true }).check();
  await expect(slots.getByRole('status')).toHaveText('Selected: 10:30');
  const range = f(page, 'time-picker', 8),
    end = range.getByLabel('End time');
  await end.fill('08:30');
  await expect(range.locator('[data-range-status]')).toContainText('End must not precede start.');
  await end.fill('16:00');
  await range.getByRole('button', { name: 'Check sample time' }).press('Enter');
  await expect(range.locator('output')).toContainText('09:00–16:00');
});
test('time zone conversion and staged confirmation do not send anything', async ({ page }) => {
  const zone = f(page, 'time-picker', 9);
  await zone.getByRole('combobox', { name: 'Display zone' }).selectOption('America/New_York');
  await expect(zone.getByRole('status')).toContainText('10:30');
  const draft = f(page, 'time-picker', 10);
  await draft.getByLabel('Draft time').fill('09:15');
  await expect(draft.getByRole('status')).toHaveText('Applied: 08:00');
  await draft.getByRole('button', { name: 'Apply sample time' }).press('Enter');
  await expect(draft.getByRole('status')).toHaveText('Applied: 09:15');
});
test('period parser accepts years and quarters but rejects invalid civil dates', async ({ page }) => {
  const area = f(page, 'date-selector', 1),
    input = area.getByRole('textbox', { name: 'Year, quarter, or date' }),
    submit = area.getByRole('button', { name: 'Apply sample date' });
  await input.fill('Q4');
  await submit.press('Enter');
  await expect(area.locator('output')).toHaveText('Q4 2026');
  await input.fill('2/30/2026');
  await submit.press('Enter');
  expect(await input.evaluate((el) => el.validity.valid)).toBe(false);
  await expect(area.locator('output')).toHaveText('Q4 2026');
  await input.fill('10/14/2026');
  await submit.press('Enter');
  await expect(area.locator('output')).toHaveText('October 14, 2026');
});
test('date dialog and time disclosure keep named controls', async ({ page }) => {
  const area = f(page, 'date-selector', 3);
  await area.getByRole('button', { name: 'Open date dialog' }).press('Enter');
  const dialog = area.getByRole('dialog', { name: 'Select a sample due date' });
  await expect(dialog.getByRole('textbox', { name: 'Year, quarter, or date' })).toBeVisible();
  await dialog.getByRole('button', { name: 'Close dialog' }).press('Enter');
  await expect(dialog).toBeHidden();
  const time = f(page, 'time-picker', 2);
  await time.locator('summary').press('Enter');
  await expect(time.locator('input[type=time]')).toBeVisible();
});
test('date language switch and sample date-time preview are local', async ({ page }) => {
  const locale = f(page, 'date-selector', 4);
  await locale.getByRole('combobox', { name: 'Display language' }).selectOption('de-DE');
  await expect(locale.locator('output')).toContainText('Oktober');
  const schedule = f(page, 'time-picker', 13);
  await schedule.getByRole('button', { name: 'Preview schedule' }).press('Enter');
  await expect(schedule.locator('output')).toContainText('Nothing was scheduled.');
});
