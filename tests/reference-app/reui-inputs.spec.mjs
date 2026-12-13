import { expect, test } from '@playwright/test';

test.setTimeout(50_000);
const specimen = (page, number) => page.locator('[data-variant-frame="reui-input-' + number + '"]');
test.beforeEach(async ({ page }) => {
  await page.goto(process.env.REUI_INPUT_TEST_URL ?? '/reference-variants/', { waitUntil: 'domcontentloaded' });
});

test('renders named native controls, required and described invalid state', async ({ page }) => {
  for (const [number, label, type] of [
    [1, 'Project name', 'text'],
    [2, 'Email', 'email'],
    [7, 'Password', 'password'],
    [8, 'Phone', 'tel'],
    [9, 'Website', 'url'],
    [10, 'Quantity', 'number'],
    [11, 'Date', 'date'],
    [12, 'Attachment', 'file'],
    [14, 'Time', 'time'],
    [28, 'Theme color', 'color'],
    [29, 'Volume', 'range'],
    [30, 'Search', 'search'],
  ])
    await expect(specimen(page, number).getByLabel(label, { exact: true })).toHaveAttribute('type', type);
  await expect(specimen(page, 4).getByRole('textbox')).toBeDisabled();
  await expect(specimen(page, 13).getByRole('textbox')).toHaveAttribute('required', '');
  await expect(specimen(page, 5).getByRole('textbox')).toHaveAccessibleDescription('Enter a complete email address.');
  const invalid = specimen(page, 21).getByRole('textbox');
  await expect(invalid).toHaveAttribute('aria-invalid', 'true');
  await expect(invalid).toHaveAccessibleDescription(/12 characters.*uppercase.*predictable/);
});

test('tracks text length, native range and file controls', async ({ page }) => {
  const counter = specimen(page, 6);
  await counter.getByRole('textbox').pressSequentially('x'.repeat(54));
  await expect(counter.getByText('50/50')).toBeVisible();
  await counter.getByRole('textbox').fill('Patch');
  await expect(counter.getByText('5/50')).toBeVisible();
  const range = specimen(page, 29).getByRole('slider', { name: 'Volume' });
  await range.press('ArrowRight');
  await expect(range).toHaveValue('51');
  await expect(specimen(page, 29).getByText('51', { exact: true })).toBeVisible();
  const file = specimen(page, 12).getByLabel('Attachment');
  await file.setInputFiles({ name: 'example.txt', mimeType: 'text/plain', buffer: Buffer.from('sample') });
  expect(await file.evaluate((input) => input.files?.[0]?.name)).toBe('example.txt');
});

test('password reveal and rule feedback stay local and keyboard accessible', async ({ page }) => {
  const toggleFrame = specimen(page, 19);
  const meterFrame = specimen(page, 23);
  const field = toggleFrame.getByLabel('Password', { exact: true });
  await field.fill('Example-password');
  const toggle = toggleFrame.getByRole('button', { name: 'Show password' });
  await toggle.press('Space');
  await expect(field).toHaveAttribute('type', 'text');
  await expect(toggleFrame.getByRole('button', { name: 'Hide password' })).toHaveAttribute('aria-pressed', 'true');
  await expect(meterFrame.getByLabel('New password')).toHaveAttribute('type', 'password');
  await toggleFrame.getByRole('button', { name: 'Hide password' }).press('Enter');
  await expect(field).toHaveAttribute('type', 'password');
  await toggleFrame.getByRole('link', { name: 'Password help' }).press('Enter');
  await expect(toggleFrame.getByText(/use your account provider/i)).toBeVisible();
  await specimen(page, 22).getByLabel('Password').fill('abc');
  await expect(specimen(page, 22).getByText(/still needed/i)).toBeVisible();
  await meterFrame.getByLabel('New password').fill('Example!4');
  await expect(meterFrame.getByText('5/5 rules met.')).toBeVisible();
  await expect(meterFrame.locator('.meter i[data-met]')).toHaveCount(5);
  await meterFrame.getByLabel('New password').clear();
  await expect(meterFrame.getByText('0/5 rules met.')).toBeVisible();
});

test('contact validation and reset never transmit the preview fields', async ({ page }) => {
  const frame = specimen(page, 15);
  const posts = [];
  page.on('request', (request) => {
    if (request.method() === 'POST') posts.push(request.url());
  });
  const submit = frame.getByRole('button', { name: 'Validate locally' });
  const status = frame.getByRole('status');
  await submit.click();
  await expect(frame.getByRole('textbox', { name: 'Address' })).toBeFocused();
  await expect(status).toHaveText('Preview only. No contact data is sent.');
  await frame.getByRole('textbox', { name: 'Phone' }).fill('+1 555 555 0100');
  await frame.getByRole('combobox', { name: 'Country' }).selectOption('ca');
  await frame.getByRole('textbox', { name: 'Address' }).fill('1 Example Way');
  await submit.click();
  await expect(status).toHaveText('Local validation passed. No data was sent.');
  await frame.getByRole('button', { name: 'Reset' }).click();
  await expect(frame.getByRole('textbox', { name: 'Address' })).toHaveValue('');
  await expect(frame.getByRole('combobox', { name: 'Country' })).toHaveValue('us');
  await expect(status).toHaveText('Preview only. No contact data is sent.');
  expect(posts).toEqual([]);
});

test('tooltip dismisses on Escape and compact inputs retain visible focus', async ({ page }) => {
  const frame = specimen(page, 16);
  const help = frame.getByRole('button', { name: 'About Username' });
  await help.focus();
  await expect(frame.getByRole('tooltip')).toBeVisible();
  await help.press('Escape');
  await expect(frame.getByRole('tooltip')).toBeHidden();
  await expect(help).toBeFocused();
  await help.press('Enter');
  await expect(frame.getByRole('tooltip')).toBeVisible();
  for (const n of [25, 27, 30, 31]) {
    const field = specimen(page, n).locator('input');
    await field.press('Tab'); // Enter keyboard modality before focusing the field.
    await field.focus();
    expect(await field.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe('none');
  }
});

test('retains native field semantics and disables local submit without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 840 } });
  try {
    const page = await context.newPage();
    await page.goto(process.env.REUI_INPUT_TEST_URL ?? 'http://127.0.0.1:4323/reference-variants/', {
      waitUntil: 'domcontentloaded',
    });
    await expect(specimen(page, 15).getByRole('button', { name: 'Validate locally' })).toBeDisabled();
    await expect(specimen(page, 19).getByLabel('Password', { exact: true })).toHaveAttribute('type', 'password');
    await expect(specimen(page, 19).getByRole('button', { name: 'Show password' })).toBeHidden();
    const name = specimen(page, 20).getByRole('textbox', { name: 'Full name' });
    await name.fill('Alex Rivera');
    await expect(name).toHaveValue('Alex Rivera');
    const form = specimen(page, 15).locator('form');
    expect(await form.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  } finally {
    await context.close();
  }
});
