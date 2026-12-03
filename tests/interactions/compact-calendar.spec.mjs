import { expect, test } from '@playwright/test';

const preview = (page, id) => page.locator(`[data-pattern-frame="${id}"]`);
const field = (calendar, date) => calendar.locator(`input[value="${date}"]:not([type=hidden])`);

test('compact multiple calendar preserves native form values across months', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const calendar = preview(page, 'nine-calendar-multiple-demo');
  const next = calendar.getByRole('button', { name: 'Next month' });
  await field(calendar, '2026-12-19').press('Space');
  await expect(field(calendar, '2026-12-19')).toBeChecked();
  await expect(field(calendar, '2026-12-19')).toBeFocused();
  await next.press('Enter');
  await expect(next).toBeFocused();
  await expect(calendar.getByRole('table', { name: 'January 2027' })).toBeVisible();
  await field(calendar, '2027-01-09').press('Space');
  const values = await calendar.locator('form').evaluate((form) => new FormData(form).getAll('appointment').sort());
  expect(values).toEqual(['2026-12-08', '2026-12-15', '2026-12-19', '2027-01-09']);
});

test('compact preset selects its real date, rather than just changing the month', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto('/reference-patterns/');
  const calendar = preview(page, 'uiable-calendar-presets');
  const shortcut = calendar.getByRole('button', { name: 'In a week', exact: true });
  await shortcut.press('Enter');
  await expect(shortcut).toBeFocused();
  await expect(calendar.getByRole('table', { name: 'January 2027' })).toBeVisible();
  await expect(field(calendar, '2027-01-04')).toBeChecked();
  expect(await calendar.locator('tui-compact-calendar').evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
});
