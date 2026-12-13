import { expect, test } from '@playwright/test';

const path = process.env.REUI_SELECT_TEST_URL ?? '/reference-variants/';
const frame = (page, id) => page.locator('[data-variant-frame="reui-' + id + '"]');
test.setTimeout(50_000);
test.beforeEach(async ({ page }) => {
  await page.goto(path, { waitUntil: 'domcontentloaded' });
});

test('grouped choices, long lists and labeled native fields retain native values', async ({ page }) => {
  for (const id of ['select-3', 'native-select-2']) {
    const select = frame(page, id).getByRole('combobox');
    await expect(select.locator('optgroup')).toHaveCount(2);
    await select.selectOption('spinach');
    await expect(select).toHaveValue('spinach');
  }
  const long = frame(page, 'select-4').getByRole('combobox', { name: 'Inventory item' });
  await expect(long.locator('option')).toHaveCount(101);
  await long.focus();
  await expect(long).toBeFocused();
  await long.selectOption('item-99');
  await expect(long).toHaveValue('item-99');
  const country = frame(page, 'native-select-4').getByLabel('Country');
  await country.selectOption('ca');
  await expect(country).toHaveValue('ca');
  const separated = frame(page, 'select-24').getByRole('combobox');
  await expect(separated.locator('optgroup[label="Backend"]')).toHaveCount(1);
  await separated.selectOption('python');
  await expect(separated).toHaveValue('python');
});

test('disabled items and controls are native; example invalid state has a name and clears', async ({ page }) => {
  for (const id of ['select-7', 'native-select-1']) {
    await expect(frame(page, id).locator('option[value=grapes]')).toBeDisabled();
  }
  for (const id of ['select-10', 'native-select-5']) {
    await expect(frame(page, id).getByRole('combobox')).toBeDisabled();
  }
  for (const [id, value] of [
    ['select-9', 'apple'],
    ['native-select-6', '1'],
  ]) {
    const f = frame(page, id);
    const select = f.getByRole('combobox');
    await expect(select).toHaveAttribute('aria-invalid', 'true');
    await expect(select).toHaveAccessibleDescription('Choose an option to clear this example error.');
    await select.selectOption(value);
    await expect(select).not.toHaveAttribute('aria-invalid');
    await expect(f.getByText('Choose an option to clear this example error.')).toBeHidden();
  }
});

test('rich plan and icon choices preserve meaningful fallback labels and real values', async ({ page }) => {
  const icon = frame(page, 'select-2').getByRole('combobox', { name: 'Workspace view' });
  await icon.selectOption('security');
  await expect(icon).toHaveValue('security');
  await expect(icon.locator('option[value=security]')).toContainText('Security');
  const plan = frame(page, 'select-6').getByRole('combobox', { name: 'Subscription plan' });
  await expect(plan).toHaveValue('starter');
  await expect(plan.locator('option[value=enterprise]')).toContainText('For an organization with several teams.');
  await plan.selectOption('enterprise');
  await expect(plan).toHaveValue('enterprise');
});

test('inline search and status act together and announce the scoped result', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const f = frame(page, 'select-13');
  const search = f.getByRole('searchbox', { name: 'Search sample accounts' });
  await expect(f.getByRole('status')).toHaveText('3 matching accounts');
  await search.fill('harbor');
  await expect(f.getByText('Harbor Labs')).toBeVisible();
  await expect(f.getByText('Atlas Systems')).toBeHidden();
  await f.getByRole('combobox', { name: 'Account status' }).selectOption('active');
  await expect(f.getByText('No accounts match.')).toBeVisible();
  await expect(f.getByRole('status')).toHaveText('0 matching accounts');
  await search.fill('');
  await expect(f.getByRole('status')).toHaveText('2 matching accounts');
  expect(await f.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
});

test('keyboard submission reads FormData and clear restores native select focus', async ({ page }) => {
  const submit = frame(page, 'select-14');
  const named = submit.getByRole('combobox', { name: 'Fruit' });
  await named.selectOption('banana');
  await named.press('Tab');
  await expect(submit.getByRole('button', { name: 'Submit' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(submit.locator('output')).toHaveText('Sample selection: banana');
  const chevrons = frame(page, 'select-22');
  const native = chevrons.getByRole('combobox', { name: 'Fruit' });
  const clear = chevrons.getByRole('button', { name: 'Clear selection' });
  await expect(clear).toBeDisabled();
  await native.selectOption('strawberry');
  await clear.press('Enter');
  await expect(native).toHaveValue('');
  await expect(native).toBeFocused();
  await expect(clear).toBeDisabled();
});

test('without JavaScript the named select submits through an ordinary GET form', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const submit = frame(page, 'select-14');
    await submit.getByRole('combobox', { name: 'Fruit' }).selectOption('blueberry');
    await submit.getByRole('button', { name: 'Submit' }).press('Enter');
    await expect.poll(() => new URL(page.url()).searchParams.get('fruit')).toBe('blueberry');
    await expect(frame(page, 'native-select-4').getByLabel('Country')).toBeVisible();
  } finally {
    await context.close();
  }
});
