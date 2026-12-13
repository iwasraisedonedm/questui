import { expect, test } from '@playwright/test';
const path = process.env.REUI_AUTO_TEST_URL ?? '/reference-variants/';
const frame = (p, n) => p.locator('[data-variant-frame="reui-autocomplete-' + n + '"]');
const input = (f) => f.locator('tui-autocomplete input');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('ordinary autocomplete preserves arbitrary unmatched input', async ({ page }) => {
  const f = frame(page, 1),
    field = input(f);
  await field.fill('Custom work note');
  await field.press('Tab');
  await expect(field).toHaveValue('Custom work note');
  await expect(frame(page, 2).locator('tui-autocomplete input')).toBeDisabled();
});
test('auto-highlight commits a suggestion and visible labels name the input', async ({ page }) => {
  const f = frame(page, 3);
  await input(f).fill('Feat');
  await input(f).press('Enter');
  await expect(input(f)).toHaveValue('Feature');
  await expect(frame(page, 4).getByRole('combobox', { name: 'Feature label', exact: true })).toBeVisible();
});
test('clear and open remain independent, with a return to the input', async ({ page }) => {
  const f = frame(page, 7),
    field = input(f);
  await f.getByRole('button', { name: 'Show suggestions' }).press('Enter');
  await expect(field).toBeFocused();
  await expect(f.getByRole('option', { name: 'Feature', exact: true })).toBeVisible();
  await field.fill('Feature');
  await f.getByRole('button', { name: 'Clear input' }).press('Enter');
  await expect(field).toHaveValue('');
  await expect(field).toBeFocused();
  await expect(f.getByRole('listbox')).toHaveCount(0);
});
test('grouped search matches department and role text', async ({ page }) => {
  const f = frame(page, 8);
  await input(f).fill('Marketing');
  await expect(f.getByRole('option', { name: /Emily Clark/ })).toBeVisible();
  await expect(f.getByRole('option', { name: /John Doe/ })).toHaveCount(0);
  await input(f).fill('Backend developer');
  await expect(f.getByRole('option', { name: /Mike Wilson/ })).toBeVisible();
});
test('async fixture cancels stale requests and reports empty and error states', async ({ page }) => {
  const f = frame(page, 9),
    field = input(f);
  await f.evaluate((el) =>
    el.addEventListener('tui-autocomplete-query', (event) => {
      el.dataset.lastQuery = event.detail.query;
    }),
  );
  await field.fill('Py');
  await expect(f).toHaveAttribute('data-last-query', 'Py');
  await field.fill('React');
  await expect(f.getByRole('option', { name: /Alex Chen/ })).toBeVisible();
  await page.waitForTimeout(550);
  await expect(f.getByRole('option', { name: /Michael Rodriguez/ })).toHaveCount(0);
  await field.fill('offline');
  await expect(f.locator('[data-suggest-note]')).toContainText('Sample search failed');
  await field.fill('zzzz');
  await expect(f.locator('[data-suggest-empty]')).toBeVisible();
});
test('form rejects unknown text, submits an allowed named feature, and resets', async ({ page }) => {
  const f = frame(page, 12),
    field = input(f);
  await field.fill('Unknown');
  await f.getByRole('button', { name: 'Submit' }).press('Enter');
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(field).toHaveAccessibleDescription('Choose one of the listed features before submitting.');
  await field.fill('Feature');
  await f.getByRole('button', { name: 'Submit' }).press('Enter');
  await expect(f.locator('output')).toHaveText('Sample feature: Feature');
  await f.getByRole('button', { name: 'Reset' }).press('Enter');
  await expect(field).toHaveValue('');
  await expect(f.locator('output')).toBeHidden();
});
test('plain text and the static datalist are available without script', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  try {
    const p = await ctx.newPage();
    await p.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const f = frame(p, 1);
    await expect(input(f)).toHaveAttribute('list', /.+/);
    await expect(f.locator('datalist option[value=Feature]')).toHaveCount(1);
    await input(f).fill('Free text');
    await expect(input(f)).toHaveValue('Free text');
  } finally {
    await ctx.close();
  }
});
