import { expect, test } from '@playwright/test';
const path = process.env.REUI_COMBO_TEST_URL ?? '/reference-variants/';
const frame = (p, n) => p.locator('[data-variant-frame="reui-combobox-' + n + '"]');
const choose = (f) => f.locator('summary').first();
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
async function values(f) {
  return f.evaluate((el) => {
    const form = document.createElement('form');
    form.id = 'probe-' + Math.random().toString(36).slice(2);
    el.after(form);
    for (const input of el.querySelectorAll('input[name],select[name]')) input.setAttribute('form', form.id);
    const result = new FormData(form).getAll('choices');
    form.remove();
    return result;
  });
}
test('multiple choices submit repeated named values and chip removal restores focus', async ({ page }) => {
  const f = frame(page, 12);
  await choose(f).press('Enter');
  const query = f.getByRole('searchbox', { name: 'Search choices' });
  await query.fill('astro');
  await f.getByRole('checkbox', { name: 'Astro' }).check();
  expect(await values(f)).toEqual(['next', 'astro']);
  await f.getByRole('button', { name: 'Remove Next.js' }).press('Enter');
  await expect(query).toBeFocused();
  expect(await values(f)).toEqual(['astro']);
});
test('disabled, invalid, and non-removable tags remain distinct', async ({ page }) => {
  const disabled = frame(page, 13);
  await expect(disabled.getByText('Selection is disabled.')).toBeVisible();
  expect(await values(disabled)).toEqual([]);
  const invalid = frame(page, 14);
  await choose(invalid).press('Enter');
  const field = invalid.getByRole('searchbox');
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(field).toHaveAccessibleDescription('Review the selected frameworks.');
  const plain = frame(page, 15);
  await expect(plain.getByRole('button', { name: /Remove/ })).toHaveCount(0);
  await choose(plain).press('Enter');
  await plain.getByRole('checkbox', { name: 'SvelteKit' }).uncheck();
  expect(await values(plain)).toEqual(['next']);
});
test('member search matches metadata, and capped tags keep every selected value', async ({ page }) => {
  const tags = frame(page, 20);
  await choose(tags).press('Enter');
  await tags.getByRole('searchbox').fill('sarah@example.test');
  await expect(tags.getByRole('checkbox')).toHaveCount(1);
  await tags.getByRole('checkbox', { name: /Sarah Chen/ }).check();
  await expect(tags.getByRole('status')).toContainText('Sarah Chen');
  const members = frame(page, 24);
  await expect(members.getByText('+1', { exact: true })).toBeVisible();
  expect(await values(members)).toHaveLength(5);
  await choose(members).press('Enter');
  await members.getByRole('button', { name: 'Clear selections' }).press('Enter');
  expect(await values(members)).toEqual([]);
});
test('date presets produce a real date, custom input gets focus, and clearing works', async ({ page }) => {
  const f = frame(page, 25),
    date = f.getByLabel('Start date', { exact: true });
  await f.locator('tui-reui-combo-closeout').evaluate((el) => (el.dataset.today = '2026-01-31'));
  async function pick(label) {
    await f.locator('[data-combobox-trigger]').press('Enter');
    await f.locator('[data-tui-combobox-input]').fill(label);
    await f.locator('[data-tui-combobox-input]').press('Enter');
  }
  await pick('In one month');
  await expect(date).toHaveValue('2026-02-28');
  await pick('Custom date');
  await expect(date).toBeFocused();
  await date.fill('2026-02-13');
  await expect(f.getByRole('status')).toContainText('2026-02-13');
  await pick('No date');
  await expect(date).toHaveValue('');
});
test('label metadata search and Escape keep native input and focus semantics', async ({ page }) => {
  const f = frame(page, 26);
  const summary = choose(f);
  await summary.press('Enter');
  const search = f.getByRole('searchbox');
  await search.fill('defect');
  await f.getByRole('checkbox', { name: /Bug/ }).check();
  expect(await values(f)).toEqual(['feature', 'bug']);
  await search.press('Escape');
  await expect(summary).toBeFocused();
  await expect(search).toBeHidden();
});
test('assignee commits locally and invitation stays a draft', async ({ page }) => {
  const f = frame(page, 28);
  await f.locator('[data-combobox-trigger]').press('Enter');
  await f.locator('[data-tui-combobox-input]').fill('Emma');
  await f.locator('[data-tui-combobox-input]').press('Enter');
  await expect(f.locator('[data-tui-combobox-value]')).toHaveValue('member-2');
  await f.getByText('Draft invitation', { exact: true }).press('Enter');
  await f.getByLabel('Email address').fill('sample@example.test');
  await f.getByRole('button', { name: 'Preview draft' }).press('Enter');
  await expect(f.locator('[data-invite-status]')).toContainText('Nothing was sent');
});
test('without scripts, a native multiple select retains named initial values', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 820 } });
  try {
    const page = await ctx.newPage();
    await page.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const f = frame(page, 15);
    const native = f.getByRole('listbox', { name: 'Frameworks' });
    await expect(native).toBeVisible();
    expect(await values(f)).toEqual(['next', 'svelte']);
    await native.selectOption(['nuxt', 'astro']);
    expect(await values(f)).toEqual(['nuxt', 'astro']);
  } finally {
    await ctx.close();
  }
});
