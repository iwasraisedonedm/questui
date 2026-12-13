import { expect, test } from '@playwright/test';

const visit = async (page, section, slug) => {
  await page.goto('/pixel-ui/' + section + '/#' + slug);
  await page.waitForFunction(() => customElements.get('pixel-ui-study'));
  return page.locator('#' + slug).locator('pixel-ui-study');
};

test('the Pixel UI select-all checkbox is natively mixed and keyboard-operable', async ({ page }) => {
  const study = await visit(page, 'checkbox', 'checkbox-select-all-pattern');
  const master = study.getByRole('checkbox', { name: 'Select all' });
  const child = study.getByRole('checkbox', { name: 'Gamma' });
  await expect(master).toHaveJSProperty('indeterminate', true);
  await master.focus();
  await page.keyboard.press('Space');
  await expect(child).toBeChecked();
  await page.keyboard.press('Space');
  await expect(child).not.toBeChecked();
});

test('conditional options and multiple selections update native form state', async ({ page }) => {
  const radio = await visit(page, 'radio', 'radio-conditional-content');
  await radio.getByRole('radio', { name: 'Email', exact: true }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(radio.getByRole('textbox', { name: 'Mobile number' })).toBeVisible();
  const select = await visit(page, 'select', 'select-multiple-selection');
  await select.getByRole('listbox').selectOption(['apple', 'orange']);
  await expect(select.getByText('Apple, Orange')).toBeVisible();
});

test('the registration form validates locally, never sending passwords', async ({ page }) => {
  const study = await visit(page, 'field', 'field-registration-form-with-custom-validation');
  await study.getByLabel('Username').fill('quest');
  await study.getByLabel('Email').fill('demo@example.com');
  await study.getByLabel(/^Password/).fill('fixture123');
  await study.getByLabel('Confirm password').fill('mismatch123');
  await study.getByRole('button', { name: 'Create account' }).click();
  await expect(study.getByText('Passwords do not match.')).toBeVisible();
  await study.getByLabel('Confirm password').fill('fixture123');
  await study.getByRole('button', { name: 'Create account' }).click();
  await expect(study.getByText('Validated locally. Nothing was sent.')).toBeVisible();
  expect(new URL(page.url()).search).toBe('');
});

test('number step buttons enforce limits and remain a dragging alternative', async ({ page }) => {
  const study = await visit(page, 'number-field', 'number-field-with-min-and-max');
  const increment = study.getByRole('button', { name: 'Increase Number' });
  for (let i = 0; i < 5; i++) await increment.click();
  await expect(study.getByRole('spinbutton')).toHaveValue('100');
  await expect(increment).toBeDisabled();
});
