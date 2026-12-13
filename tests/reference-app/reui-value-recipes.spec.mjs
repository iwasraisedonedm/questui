import { expect, test } from '@playwright/test';
const path = process.env.REUI_VALUE_TEST_URL ?? '/reference-variants/';
const f = (page, family, i) => page.locator('[data-variant-frame="reui-' + family + '-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('disabled and vertical ranges expose native states', async ({ page }) => {
  await expect(f(page, 'slider', 2).getByRole('slider')).toBeDisabled();
  const vertical = f(page, 'slider', 4).getByRole('slider', { name: 'Vertical gain' });
  await expect(vertical).toHaveAttribute('aria-orientation', 'vertical');
  await vertical.press('End');
  await expect(vertical).toHaveValue('100');
});
test('multiple controls never cross and provide updated range text', async ({ page }) => {
  const area = f(page, 'slider', 6);
  const min = area.getByRole('slider', { name: 'Minimum price' }),
    max = area.getByRole('slider', { name: 'Maximum price' });
  await min.press('End');
  await expect(min).toHaveValue('80');
  await max.press('Home');
  await expect(max).toHaveValue('80');
  await expect(area.getByText('Maximum: 80')).toBeVisible();
});
test('controlled range and number companion stay in sync', async ({ page }) => {
  const controlled = f(page, 'slider', 5);
  await controlled.getByRole('button', { name: 'Set 75' }).press('Enter');
  await expect(controlled.getByRole('slider')).toHaveValue('75');
  const input = f(page, 'slider', 7),
    number = input.getByRole('spinbutton', { name: 'Numeric level' });
  await number.fill('38');
  await number.press('Tab');
  await expect(input.getByRole('slider')).toHaveValue('38');
});
test('numeric and half-step ratings are named and editable by keyboard', async ({ page }) => {
  await expect(f(page, 'rating', 2).getByText('Rating: 3.5 / 5')).toBeVisible();
  const edit = f(page, 'rating', 4),
    star = edit.getByRole('radio', { name: '5 of 5 stars' });
  await star.press('Space');
  await expect(star).toBeChecked();
  const half = f(page, 'rating', 7).getByRole('radio', { name: '4.5', exact: true });
  await half.press('Space');
  await expect(half).toBeChecked();
});
test('number steppers update locally and native validation blocks out-of-range values', async ({ page }) => {
  const step = f(page, 'number-field', 5);
  await step.getByRole('button', { name: 'Increase Quantity' }).press('Enter');
  await expect(step.getByRole('spinbutton')).toHaveValue('4');
  const verify = f(page, 'number-field', 6),
    number = verify.getByRole('spinbutton', { name: 'Sample quantity' });
  await number.fill('15');
  await verify.getByRole('button', { name: 'Check sample quantity' }).press('Enter');
  await expect(number).toBeFocused();
  await expect(verify.getByRole('status')).toBeEmpty();
  await number.fill('5');
  await verify.getByRole('button', { name: 'Check sample quantity' }).press('Enter');
  await expect(verify.getByRole('status')).toContainText('Sample quantity is valid.');
});
test('sample verification sanitizes text and never keeps the submitted code', async ({ page }) => {
  const digits = f(page, 'input-otp', 2).getByRole('textbox');
  await digits.fill('A12B34');
  await expect(digits).toHaveValue('1234');
  const mixed = f(page, 'input-otp', 4).getByRole('textbox');
  await mixed.fill('A12B34');
  await expect(mixed).toHaveValue('A12B34');
  const verify = f(page, 'input-otp', 6),
    entry = verify.getByRole('textbox');
  await expect(entry).toHaveAttribute('autocomplete', 'off');
  await entry.fill('123456');
  await verify.getByRole('button', { name: 'Verify sample' }).press('Enter');
  await expect(verify.locator('[data-value-result]')).toContainText('Nothing was sent.');
  await expect(entry).toHaveValue('');
});
