import { expect, test } from '@playwright/test';

test.setTimeout(50_000);
const path = process.env.REUI_SINGLE_TEST_URL ?? '/reference-variants/';
const frame = (page, id) => page.locator('[data-variant-frame="reui-' + id + '"]');
test.beforeEach(async ({ page }) => {
  await page.goto(path, { waitUntil: 'domcontentloaded' });
});

test('native radio arrows skip disabled choices and do not change other groups', async ({ page }) => {
  const first = frame(page, 'radio-group-1');
  await expect(first.getByRole('radio', { name: 'Comfortable' })).toBeChecked();
  await first.getByRole('radio', { name: 'Comfortable' }).press('ArrowRight');
  await expect(first.getByRole('radio', { name: 'Compact' })).toBeChecked();
  const second = frame(page, 'radio-group-2');
  await expect(second.getByRole('radio', { name: 'Comfortable' })).toBeDisabled();
  await second.getByRole('radio', { name: 'Default', exact: true }).press('Space');
  await second.getByRole('radio', { name: 'Default', exact: true }).press('ArrowRight');
  await expect(second.getByRole('radio', { name: 'Compact' })).toBeChecked();
  await expect(first.getByRole('radio', { name: 'Compact' })).toBeChecked();
  expect(await first.getByRole('radio', { name: 'Compact' }).getAttribute('name')).not.toBe(
    await second.getByRole('radio', { name: 'Compact' }).getAttribute('name'),
  );
});

test('packaged radio selections submit one native value and reset correctly', async ({ page }) => {
  const frameRoot = frame(page, 'radio-group-17');
  await frameRoot.evaluate((node) => {
    const group = node.querySelector('fieldset');
    const form = document.createElement('form');
    group.before(form);
    form.append(group);
  });
  await expect(frameRoot.getByRole('radio', { name: 'Pro', exact: true })).toHaveAccessibleDescription(
    /small teams.*\$19\/mo/,
  );
  await frameRoot.getByRole('radio', { name: 'Enterprise' }).check();
  const values = await frameRoot.locator('form').evaluate((form) => [...new FormData(form).values()]);
  expect(values).toEqual(['enterprise']);
  await frameRoot.locator('form').evaluate((form) => form.reset());
  await expect(frameRoot.getByRole('radio', { name: 'Pro', exact: true })).toBeChecked();
});

test('radio help and descriptive errors stay accessible and separate from selection', async ({ page }) => {
  const invalid = frame(page, 'radio-group-4');
  await expect(invalid.getByRole('radio', { name: 'Email only' })).toHaveAccessibleDescription(
    'Choose a verified channel in your account settings.',
  );
  await expect(invalid.getByRole('radio', { name: 'SMS only' })).toHaveAttribute('aria-invalid', 'true');
  const f = frame(page, 'radio-group-14');
  const trigger = f.getByRole('button', { name: 'About Private' });
  await trigger.focus();
  await expect(f.getByRole('tooltip', { name: /only invited viewers/ })).toBeVisible();
  await trigger.press('Escape');
  await expect(f.getByRole('tooltip', { name: /only invited viewers/ })).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(f.getByRole('radio', { name: 'Public', exact: true })).toBeChecked();
});

test('textarea keeps valid names, described errors and native editing', async ({ page }) => {
  const bare = frame(page, 'textarea-1').getByRole('textbox', { name: 'Message' });
  await bare.fill('First line\nSecond line');
  await expect(bare).toHaveValue('First line\nSecond line');
  const invalid = frame(page, 'textarea-2').getByRole('textbox', { name: 'Message' });
  await expect(invalid).toHaveAttribute('aria-invalid', 'true');
  await expect(invalid).toHaveAccessibleDescription('Add a message before continuing.');
  await expect(frame(page, 'textarea-5').getByRole('textbox')).toBeDisabled();
});

test('autosize, counter and native maximum reflect real input', async ({ page }) => {
  const f = frame(page, 'textarea-6');
  const bio = f.getByRole('textbox', { name: 'Bio' });
  const initial = await bio.evaluate((el) => el.offsetHeight);
  await bio.fill('Line 1\nLine 2\nLine 3\nLine 4\nLine 5\nLine 6');
  await expect.poll(() => bio.evaluate((el) => el.offsetHeight)).toBeGreaterThan(initial);
  await expect(f.getByText('41 / 280')).toBeVisible();
  await bio.fill('x'.repeat(286));
  await expect(f.getByText('280 / 280')).toBeVisible();
  await expect(f.locator('tui-reui-textarea')).toHaveAttribute('data-limit', 'full');
  await bio.fill('Shorter');
  await expect(f.getByText('7 / 280')).toBeVisible();
  await expect.poll(() => bio.evaluate((el) => el.offsetHeight)).toBe(initial);
});

test('without scripts radios still switch and textarea preserves its native length limit', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 820 } });
  try {
    const page = await context.newPage();
    await page.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const f = frame(page, 'radio-group-11');
    await f.getByRole('radio', { name: 'Reports' }).check();
    await expect(f.getByRole('radio', { name: 'Reports' })).toBeChecked();
    expect(await f.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    const bio = frame(page, 'textarea-6').getByRole('textbox', { name: 'Bio' });
    await expect(bio).toHaveAttribute('maxlength', '280');
    await expect(bio).toHaveAccessibleDescription('Maximum 280 characters.');
  } finally {
    await context.close();
  }
});
