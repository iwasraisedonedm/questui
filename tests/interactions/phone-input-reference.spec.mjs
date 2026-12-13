import { expect, test } from '@playwright/test';

const preview = (page, name) => page.locator('[data-pattern-frame="nine-phone-input-' + name + '-demo"]');

test('international paste updates the calling region and honors the formatting mode on blur', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const international = preview(page, 'international');
  const number = international.getByRole('textbox');
  await number.fill('+442079460011');
  await expect(number).toHaveValue('+442079460011');
  await number.press('Tab');
  await expect(number).toHaveValue('+44 20 7946 0011');
  await expect(international.getByRole('combobox')).toHaveValue('+44');

  const seeded = preview(page, 'initial-value-format').getByRole('textbox');
  await expect(seeded).toHaveValue('212 555 0142');
  await seeded.fill('2125550133');
  await seeded.press('Tab');
  await expect(seeded).toHaveValue('2125550133');

  const readouts = preview(page, 'formatting-value');
  await readouts.getByRole('textbox').fill('+442079460012');
  await expect(readouts.locator('[data-phone-national]')).toHaveText('020 7946 0012');
  await expect(readouts.locator('[data-phone-international]')).toHaveText('+44 20 7946 0012');
  await expect(readouts.locator('[data-phone-code]')).toHaveText('+44');
});

test('phone checks announce invalid format after editing without posting gallery data', async ({ page }) => {
  let posts = 0;
  page.on('request', (request) => {
    if (request.method() === 'POST') posts++;
  });
  await page.goto('/reference-patterns/');
  const number = preview(page, 'with-validation').getByRole('textbox');
  await number.fill('123');
  await expect(number).not.toHaveAttribute('aria-invalid', 'true');
  await number.press('Tab');
  await expect(number).toHaveAttribute('aria-invalid', 'true');
  await expect(number).toHaveAccessibleDescription(/fits the selected region format/);
  await number.fill('2125550143');
  await expect(number).not.toHaveAttribute('aria-invalid', 'true');
  await expect(number).not.toHaveAccessibleDescription(/fits the selected region format/);

  const form = preview(page, 'form');
  await form.getByRole('textbox').fill('2125550143');
  await form.getByRole('button', { name: 'Check callback details' }).press('Enter');
  await expect(form.locator('[data-phone-gallery-status]')).toHaveText(
    'Callback fields checked for +1. No number was sent or saved.',
  );
  expect(posts).toBe(0);
});
