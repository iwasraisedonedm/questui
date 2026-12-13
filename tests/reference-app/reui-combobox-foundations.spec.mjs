import { expect, test } from '@playwright/test';
const url = process.env.REUI_COMBO_TEST_URL ?? '/reference-variants/';
const frame = (p, n) => p.locator('[data-variant-frame="reui-combobox-' + n + '"]');
const text = (f) => f.locator('input[data-tui-combobox-input]');
const code = (f) => f.locator('[data-tui-combobox-value]');
test.beforeEach(async ({ page }) => page.goto(url, { waitUntil: 'domcontentloaded' }));
test('manual focus, arrows, commit, and Escape preserve the last value', async ({ page }) => {
  const f = frame(page, 1),
    field = text(f);
  await field.fill('astro');
  await expect(field).not.toHaveAttribute('aria-activedescendant');
  await field.press('ArrowDown');
  await field.press('Enter');
  await expect(code(f)).toHaveValue('astro');
  await field.fill('next');
  await field.press('Escape');
  await expect(field).toHaveValue('Astro');
  await expect(code(f)).toHaveValue('astro');
});
test('disabled, invalid, clear, and auto highlight have distinct semantics', async ({ page }) => {
  await expect(frame(page, 2).getByRole('combobox')).toBeDisabled();
  const invalid = frame(page, 3).getByRole('combobox');
  await expect(invalid).toHaveAttribute('aria-invalid', 'true');
  await expect(invalid).toHaveAccessibleDescription('Choose a framework before continuing.');
  const clear = frame(page, 4);
  await clear.getByRole('button', { name: 'Clear selection' }).press('Enter');
  await expect(text(clear)).toBeFocused();
  await expect(code(clear)).toHaveValue('');
  const highlighted = frame(page, 5),
    input = text(highlighted);
  await input.fill('svelte');
  await expect(input).toHaveAttribute('aria-activedescendant', /.+/);
  await input.press('Enter');
  await expect(code(highlighted)).toHaveValue('svelte');
});
test('group filtering and 100-option search use genuine choices', async ({ page }) => {
  const group = frame(page, 7),
    input = text(group);
  await input.focus();
  await expect(group.getByRole('group')).toHaveCount(3);
  await input.fill('Tokyo');
  await expect(group.getByRole('group')).toHaveCount(1);
  await expect(group.getByRole('option', { name: /Tokyo/ })).toBeVisible();
  const large = frame(page, 8),
    big = text(large);
  await big.fill('Item 100');
  await expect(large.getByRole('option')).toHaveCount(1);
  await big.press('ArrowDown');
  await big.press('Enter');
  await expect(code(large)).toHaveValue('item-100');
});
test('country popup and rich member searches commit and return focus', async ({ page }) => {
  for (const [n, term, value] of [
    [10, 'Albania', 'al'],
    [16, 'sarah@example.test', 'person-2'],
  ]) {
    const f = frame(page, n),
      trigger = f.getByRole('button', { expanded: false });
    await trigger.press('Enter');
    const field = text(f);
    await expect(field).toBeFocused();
    await field.fill(term);
    await field.press('ArrowDown');
    await field.press('Enter');
    await expect(code(f)).toHaveValue(value);
    await expect(trigger).toBeFocused();
  }
});
test('the form submits a named committed value, not uncommitted text', async ({ page }) => {
  const f = frame(page, 11),
    field = text(f);
  await field.fill('Not a framework');
  await f.getByRole('button', { name: 'Submit' }).press('Enter');
  await expect(f.locator('output')).toBeHidden();
  await field.fill('Nuxt');
  await field.press('ArrowDown');
  await field.press('Enter');
  await f.getByRole('button', { name: 'Submit' }).press('Enter');
  await expect(f.locator('output')).toHaveText('Sample framework: nuxt');
});
test('dialog opening and close return focus, and sample priority commits locally', async ({ page }) => {
  const f = frame(page, 17),
    trigger = f.getByRole('button', { name: 'Open framework picker' });
  await trigger.press('Enter');
  await expect(f.getByRole('dialog').getByRole('heading')).toBeFocused();
  const field = text(f);
  await field.fill('Remix');
  await field.press('ArrowDown');
  await field.press('Enter');
  await expect(code(f)).toHaveValue('remix');
  await f.getByRole('button', { name: 'Close dialog' }).press('Enter');
  await expect(trigger).toBeFocused();
  const priority = frame(page, 22);
  await priority.getByRole('button', { expanded: false }).press('Enter');
  await text(priority).fill('Urgent');
  await text(priority).press('Enter');
  await expect(code(priority)).toHaveValue('urgent');
});
test('the no-script form submits through a native named select', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 820 } });
  try {
    const p = await ctx.newPage();
    await p.goto(new URL(url, baseURL).href, { waitUntil: 'domcontentloaded' });
    const f = frame(p, 11),
      picker = f.getByRole('combobox', { name: 'Framework' });
    await picker.selectOption('remix');
    await f.getByRole('button', { name: 'Submit' }).press('Enter');
    await expect.poll(() => new URL(p.url()).searchParams.get('framework')).toBe('remix');
  } finally {
    await ctx.close();
  }
});
