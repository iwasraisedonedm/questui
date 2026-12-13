import { expect, test } from '@playwright/test';

const frame = (page, name) => page.locator('[data-pattern-frame="uiable-date-picker-' + name + '"]');

test('birth date navigation does not commit a day, and confirmation does', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/reference-patterns/');
  const view = frame(page, 'dob');
  const date = view.getByLabel('Date of birth', { exact: true });
  const opener = view.getByRole('button', { name: /Choose on calendar/ });
  await expect(date).toHaveValue('');
  await opener.press('Enter');
  const dialog = view.getByRole('dialog');
  const year = dialog.getByRole('combobox', { name: 'Year' });
  await expect(year.locator('option').first()).toHaveText('1900');
  await expect(year.locator('option').last()).toHaveText('2026');
  await year.selectOption('1988');
  await dialog.getByRole('combobox', { name: 'Month' }).selectOption('1');
  await expect(date).toHaveValue('');
  const day = dialog.getByRole('radio', { name: /February 29, 1988/ });
  await day.press('Space');
  await expect(date).toHaveValue('');
  await dialog.getByRole('button', { name: 'Confirm date' }).press('Enter');
  await expect(date).toHaveValue('1988-02-29');
  await expect(opener).toBeFocused();
  await opener.press('Enter');
  await expect(day).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(date).toHaveValue('1988-02-29');
});

test('phrase updates the native date and invalid phrases cannot submit a stale selection', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const view = frame(page, 'natural-language');
  const date = view.getByLabel('Schedule date', { exact: true });
  const phrase = view.getByLabel('Describe a date');
  await phrase.fill('in 2 weeks');
  await expect(date).toHaveValue('2026-12-18');
  await expect(view.getByRole('status')).toHaveText(/December 18, 2026/);
  await phrase.press('ArrowDown');
  const dialog = view.getByRole('dialog');
  await expect(dialog.getByRole('radio', { name: /December 18, 2026/ })).toBeChecked();
  await page.keyboard.press('Escape');
  await expect(phrase).toBeFocused();
  for (const value of ['2027-02-29', 'in 999 weeks', 'sometime']) {
    await phrase.fill(value);
    await expect(date).toHaveValue('');
    expect(await phrase.evaluate((e) => e.validity.customError)).toBe(true);
    await phrase.blur();
    await expect(phrase).toHaveAttribute('aria-invalid', 'true');
  }
  await phrase.press('ArrowDown');
  await dialog.getByRole('radio', { name: /December 9, 2026/ }).press('Space');
  await dialog.getByRole('button', { name: 'Confirm date' }).press('Enter');
  await expect(date).toHaveValue('2026-12-09');
  await expect(phrase).toHaveValue('');
  expect(await phrase.evaluate((e) => e.validity.valid)).toBe(true);
});

test('without scripts the original variants still provide editable named date inputs', async ({ browser }, info) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL: info.project.use.baseURL });
  try {
    await page.goto('/reference-patterns/');
    for (const [variant, label, name] of [
      ['dob', 'Date of birth', 'birthDate'],
      ['natural-language', 'Schedule date', 'scheduleDate'],
    ]) {
      const view = frame(page, variant);
      await expect(view.getByRole('button', { name: /Choose on calendar/ })).toHaveCount(0);
      await expect(view.getByRole('textbox', { name: 'Describe a date' })).toHaveCount(0);
      const date = view.getByLabel(label, { exact: true });
      await expect(date).toHaveAttribute('name', name);
      await date.fill('2026-12-03');
      await expect(date).toHaveValue('2026-12-03');
    }
  } finally {
    await page.close();
  }
});
