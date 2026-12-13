import { expect, test } from '@playwright/test';
const path = process.env.REUI_TOGGLE_TEST_URL ?? '/reference-variants/';
const frame = (p, id) => p.locator('[data-variant-frame="reui-' + id + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('toggle buttons keep independent pressed states and stable accessible names', async ({ page }) => {
  const f = frame(page, 'toggle-1'),
    bold = f.getByRole('button', { name: 'Toggle bold' }),
    italic = f.getByRole('button', { name: 'Toggle italic' });
  await expect(bold).toHaveAttribute('aria-pressed', 'true');
  await italic.press('Space');
  await expect(italic).toHaveAttribute('aria-pressed', 'true');
  await expect(bold).toHaveAttribute('aria-pressed', 'true');
  await bold.press('Enter');
  await expect(bold).toHaveAttribute('aria-pressed', 'false');
  const bookmark = frame(page, 'toggle-10').getByRole('button', { name: 'Toggle bookmark' });
  await bookmark.press('Enter');
  await expect(bookmark).toContainText('Bookmarked');
  await expect(bookmark).toHaveAccessibleName('Toggle bookmark');
});
test('disabled toggles, counters, and ordinary buttons remain distinct', async ({ page }) => {
  await expect(frame(page, 'toggle-13').getByRole('button', { name: 'Disabled default' })).toBeDisabled();
  const count = frame(page, 'toggle-7');
  await expect(count.getByText('3', { exact: true })).toBeVisible();
  await count.getByRole('button', { name: 'Toggle notifications' }).press('Enter');
  await expect(count.getByText('3', { exact: true })).toBeHidden();
  const comparison = frame(page, 'toggle-4');
  const button = comparison.getByRole('button', { name: 'Ordinary button' });
  await button.press('Enter');
  await expect(button).not.toHaveAttribute('aria-pressed');
  await expect(comparison.getByRole('status')).toContainText('activated locally');
});
test('pin tooltip describes the button and Escape dismisses it', async ({ page }) => {
  const f = frame(page, 'toggle-12'),
    pin = f.getByRole('button', { name: 'Pin to sidebar' });
  await pin.focus();
  await expect(pin).toHaveAccessibleDescription('Pin this item in the example sidebar.');
  await expect(f.getByRole('tooltip')).toBeVisible();
  await pin.press('Escape');
  await expect(f.getByRole('tooltip')).toHaveCount(0);
});
test('radio arrow keys keep a single alignment choice and update the specimen', async ({ page }) => {
  const f = frame(page, 'toggle-group-7');
  const left = f.getByRole('radio', { name: 'Align left' });
  await left.press('ArrowRight');
  await expect(f.getByRole('radio', { name: 'Align center' })).toBeChecked();
  await expect(left).not.toBeChecked();
  await expect(f.locator('[data-example]')).toHaveCSS('text-align', 'center');
});
test('multiple grouped choices keep repeated named values', async ({ page }) => {
  const f = frame(page, 'toggle-group-13');
  await f.getByRole('checkbox', { name: 'SMS notifications' }).press('Space');
  const values = await f.evaluate((el) => {
    const form = document.createElement('form');
    form.id = 'reui-toggle-check';
    el.after(form);
    const inputs = [...el.querySelectorAll('input')];
    inputs.forEach((input) => {
      input.setAttribute('form', form.id);
    });
    return new FormData(form).getAll(inputs[0].name);
  });
  expect(values).toEqual(['email', 'sms', 'push']);
  await expect(f.getByRole('status')).toContainText('SMS notifications');
});
test('local filters, sorting and layouts change actual sample contents', async ({ page }) => {
  const filter = frame(page, 'toggle-group-5');
  await filter.getByRole('radio', { name: 'Archived' }).press('Space');
  await expect(filter.getByText(/Archive old fixtures/)).toBeVisible();
  await expect(filter.getByText(/Draft interface/)).toBeHidden();
  const order = frame(page, 'toggle-group-15');
  await order.getByRole('radio', { name: 'Sort descending' }).press('Space');
  await expect(order.locator('ol li').first()).toHaveText('Zenith');
  const layout = frame(page, 'toggle-group-14');
  await layout.getByRole('radio', { name: '3 columns' }).press('Space');
  await expect(layout.locator('[data-example]')).toHaveAttribute('data-cols', '3');
});
test('no-script fallbacks use real checkbox and radio states', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  try {
    const p = await ctx.newPage();
    await p.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const toggle = frame(p, 'toggle-1');
    await expect(toggle.getByRole('checkbox', { name: 'Toggle bold' })).toBeChecked();
    await toggle.getByRole('checkbox', { name: 'Toggle italic' }).press('Space');
    await expect(toggle.getByRole('checkbox', { name: 'Toggle italic' })).toBeChecked();
    await expect(frame(p, 'toggle-group-16').getByRole('radio', { name: 'Monthly' })).toBeChecked();
  } finally {
    await ctx.close();
  }
});
