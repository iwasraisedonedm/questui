import { expect, test } from '@playwright/test';
const path = process.env.REUI_SELECT_TEST_URL ?? '/reference-variants/';
const frame = (page, n) => page.locator('[data-variant-frame="reui-select-' + n + '"]');
test.setTimeout(45_000);
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('modal select supports keyboard entry, Escape and return focus', async ({ page }) => {
  const f = frame(page, 11),
    trigger = f.getByRole('button', { name: 'Open fruit picker' });
  await trigger.press('Enter');
  const dialog = f.getByRole('dialog', { name: 'Choose fruit' });
  await expect(dialog.getByRole('heading')).toBeFocused();
  const picker = dialog.getByRole('combobox', { name: 'Fruit' });
  await picker.selectOption('banana');
  await picker.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.press('Enter');
  await expect(picker).toHaveValue('banana');
});
test('multiple selections submit repeated native form values and update both forms of summary', async ({ page }) => {
  for (const [n, values, total] of [
    [12, ['banana', 'apple'], 7],
    [23, ['error', 'ready'], 6],
  ]) {
    const f = frame(page, n),
      list = f.getByRole('listbox');
    await list.evaluate((el) => {
      const form = document.createElement('form');
      form.id = 'select-test-form-' + Math.random().toString(36).slice(2);
      el.after(form);
      el.setAttribute('form', form.id);
    });
    await list.selectOption(values);
    await expect(f.locator('output')).toContainText('2 / ' + total + ' selected');
    expect(await list.evaluate((el) => new FormData(el.form).getAll(el.name))).toEqual([...values].reverse());
    if (n === 23) await expect(f.locator('.markers i:not([hidden])')).toHaveCount(2);
  }
});
test('aligned enhancement is feature-gated and keeps basic selection in all engines', async ({ page }) => {
  const picker = frame(page, 15).getByRole('combobox');
  await expect(picker).toHaveAttribute('data-picker-align', 'selected');
  const supports = await page.evaluate(
    () =>
      CSS.supports('appearance', 'base-select') &&
      CSS.supports('position-anchor', '--tui-probe') &&
      CSS.supports('top', 'anchor(center)') &&
      CSS.supports('selector(::picker(select))'),
  );
  if (supports) await expect(picker).toHaveAttribute('data-picker-align-active', '');
  await picker.selectOption('blueberry');
  await expect(picker).toHaveValue('blueberry');
});
test('clear restores focus and the status filter acts on its own examples', async ({ page }) => {
  const f = frame(page, 21),
    select = f.getByRole('combobox'),
    clear = f.getByRole('button', { name: 'Clear selection' });
  await select.selectOption('astro');
  await clear.press('Enter');
  await expect(select).toHaveValue('');
  await expect(select).toBeFocused();
  const filter = frame(page, 26);
  await filter.getByRole('combobox').selectOption('archived');
  await expect(filter.getByText('Relay Studio')).toBeVisible();
  await expect(filter.getByText('Atlas Systems')).toBeHidden();
});
test('timezone groups, font specimen, and badges preserve native values', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 820 });
  const zones = frame(page, 28).getByRole('combobox');
  await expect(zones.locator('optgroup')).toHaveCount(3);
  await zones.selectOption('ist');
  await expect(zones.locator('option[value=ist]')).toHaveText('IST (UTC+05:30)');
  const font = frame(page, 31);
  await font.getByRole('combobox').selectOption('serif');
  await expect(font.locator('[data-type-sample]')).toHaveAttribute('data-font', 'serif');
  const badge = frame(page, 30).getByRole('combobox');
  await badge.selectOption('urgent');
  await expect(badge).toHaveValue('urgent');
  expect(await font.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
});
test('native multiple values and initial state are available without scripts', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const f = frame(page, 23),
      list = f.getByRole('listbox');
    await expect(f.locator('output')).toContainText('5 / 6 selected');
    await list.selectOption(['ready', 'building']);
    expect(await list.evaluate((el) => Array.from(el.selectedOptions, (item) => item.value))).toEqual([
      'ready',
      'building',
    ]);
  } finally {
    await context.close();
  }
});
