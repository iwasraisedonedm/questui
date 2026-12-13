import { expect, test } from '@playwright/test';

test.setTimeout(50_000);
const path = process.env.REUI_INPUT_GROUP_TEST_URL ?? '/reference-variants/';
const frame = (page, n) => page.locator('[data-variant-frame="reui-input-group-' + n + '"]');
test.beforeEach(async ({ page }) => {
  await page.goto(path, { waitUntil: 'domcontentloaded' });
});

test('keeps label, disabled and invalid semantics without empty visible addons', async ({ page }) => {
  await expect(frame(page, 1).getByRole('searchbox', { name: 'Search' })).toBeEditable();
  const empty = frame(page, 1).locator('.tui-input-group__addon:visible');
  await expect(empty).toHaveCount(0);
  await expect(frame(page, 2).getByRole('textbox')).toBeDisabled();
  await expect(frame(page, 3).getByRole('textbox')).toHaveAccessibleDescription(
    'Use letters, numbers and hyphens only.',
  );
  await expect(frame(page, 3).getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  await expect(frame(page, 9).getByRole('spinbutton')).toHaveAccessibleDescription('$ USD');
  const dial = frame(page, 12);
  await expect(dial.getByRole('combobox', { name: 'Dialing code' })).toHaveValue('+1');
  await dial.getByRole('combobox').press('ArrowDown');
  // The native picker may await a commit when a keyboard opens it.
  await dial.getByRole('combobox').selectOption('+44');
  await dial.getByRole('textbox', { name: 'Phone number' }).fill('555 0100');
  await expect(dial.getByRole('combobox')).toHaveValue('+44');
  await expect(dial.getByRole('textbox')).toHaveValue('555 0100');
});

test('submits and filters an actual local example index without navigation', async ({ page }) => {
  const search = frame(page, 10);
  await search.getByRole('searchbox').fill('fields');
  const before = page.url();
  await search.getByRole('searchbox').press('Enter');
  await expect(search.getByRole('status')).toHaveText('1 match in this example index.');
  await expect(search.getByText('Forms and fields')).toBeVisible();
  await expect(search.getByText('Theme palettes')).toBeHidden();
  await search.getByRole('searchbox').fill('no such entry');
  await search.getByRole('button', { name: 'Search' }).click();
  await expect(search.getByRole('status')).toHaveText('0 matches in this example index.');
  expect(page.url()).toBe(before);
});

test('copy writes actual field content or offers manual selection on failure', async ({
  page,
  context,
  browserName,
}) => {
  const specimen = frame(page, 11);
  const input = specimen.getByRole('textbox', { name: 'Share link' });
  await expect(input).toHaveAttribute('readonly', '');
  const origin = new URL(page.url()).origin;
  if (browserName === 'chromium') {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin });
    await specimen.getByRole('button', { name: 'Copy link' }).click();
    await expect(specimen.getByRole('status')).toHaveText('Link copied.');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await input.inputValue());
  } else {
    await page.evaluate(() =>
      Object.defineProperty(navigator.clipboard, 'writeText', {
        configurable: true,
        value: () => Promise.reject(new DOMException('Denied', 'NotAllowedError')),
      }),
    );
    await specimen.getByRole('button', { name: 'Copy link' }).click();
    await expect(input).toBeFocused();
    expect(await input.evaluate((el) => el.selectionEnd - el.selectionStart)).toBe((await input.inputValue()).length);
    await expect(specimen.getByRole('status')).toHaveText('Could not copy automatically. The link is selected.');
  }
});

test('shortcut selects only its own input and tooltip dismisses from the keyboard', async ({ page }) => {
  const input = frame(page, 13).getByRole('searchbox');
  await input.fill('docs');
  await input.press('Alt+Slash');
  expect(await input.evaluate((el) => [el.selectionStart, el.selectionEnd])).toEqual([0, 4]);
  const hint = frame(page, 14);
  const trigger = hint.getByRole('button', { name: 'About the monthly limit' });
  await trigger.focus();
  await expect(hint.getByRole('tooltip')).toBeVisible();
  await trigger.press('Escape');
  await expect(hint.getByRole('tooltip')).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('pending state, stacked header and footer, and native textarea limit', async ({ page }) => {
  const pending = frame(page, 15);
  await expect(pending.getByRole('textbox')).toBeDisabled();
  await expect(pending.getByRole('status')).toContainText('Loading workspace');
  const head = frame(page, 16);
  const label = await head.getByText('USER PROFILE').boundingBox();
  const control = await head.getByRole('textbox').boundingBox();
  expect(label.y + label.height).toBeLessThanOrEqual(control.y);
  const count = frame(page, 17);
  const field = count.getByRole('textbox');
  await field.fill('Test draft');
  await expect(count.getByText('10/140 characters')).toBeVisible();
  await field.fill('');
  await expect(field).toHaveAttribute('maxlength', '140');
  await field.fill('a'.repeat(146));
  await expect(count.getByText('140/140 characters')).toBeVisible();
});

test('unplugged JavaScript keeps fields usable and prevents a demo submission', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 820 } });
  try {
    const page = await context.newPage();
    await page.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    await expect(frame(page, 10).getByRole('button', { name: 'Search' })).toBeDisabled();
    await expect(frame(page, 11).getByRole('button', { name: 'Copy link' })).toBeHidden();
    const dial = frame(page, 12);
    await dial.getByRole('combobox').selectOption('+61');
    await dial.getByRole('textbox').fill('555 0100');
    await expect(dial.getByRole('textbox')).toHaveValue('555 0100');
    expect(await dial.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  } finally {
    await context.close();
  }
});
