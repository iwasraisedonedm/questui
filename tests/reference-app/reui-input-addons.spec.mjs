import { expect, test } from '@playwright/test';

test.setTimeout(50_000);
const path = process.env.REUI_ADDON_TEST_URL ?? '/reference-variants/';
const frame = (page, n) => page.locator('[data-variant-frame="reui-input-group-' + n + '"]');
test.beforeEach(async ({ page }) => {
  await page.goto(path, { waitUntil: 'domcontentloaded' });
});

test('previews the selected files and model without submitting externally', async ({ page }) => {
  const f = frame(page, 19);
  const posts = [];
  page.on('request', (r) => {
    if (r.method() === 'POST') posts.push(r.url());
  });
  await f.evaluate((root) =>
    root.addEventListener('questui:addon-intent', (e) => {
      const data = e.detail.data;
      root.dataset.model = data.get('model');
      root.dataset.files = Array.from(data.getAll('files'))
        .map((x) => x.name)
        .join(',');
      root.dataset.context = data.get('include_context');
    }),
  );
  await f
    .getByLabel('Attach files')
    .setInputFiles({ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('local sample') });
  await f.getByLabel('Prompt with attachments', { exact: true }).fill('Summarize the example notes');
  await f.getByLabel('Include draft context').check();
  await f.getByLabel('Model preset').selectOption('Deep');
  await f.getByRole('button', { name: 'Preview prompt' }).click();
  await expect(f.getByRole('status')).toContainText('1 file selected.');
  await expect(f).toHaveAttribute('data-model', 'Deep');
  await expect(f).toHaveAttribute('data-files', 'notes.txt');
  await expect(f).toHaveAttribute('data-context', 'on');
  expect(posts).toEqual([]);
});

test('filters real result rows by terms and native selections and scopes disclosures', async ({ page }) => {
  const f = frame(page, 37);
  const search = f.getByRole('searchbox');
  await search.fill('q1042 pending');
  await expect(f.getByRole('status')).toHaveText('1 result');
  await expect(f.getByText('Order Q1042')).toBeVisible();
  await f.getByRole('button', { name: 'Clear' }).press('Enter');
  await expect(search).toHaveValue('');
  await expect(search).toBeFocused();
  const summary = f.locator('summary').first();
  await summary.press('Enter');
  await f.getByRole('checkbox', { name: 'Shipped' }).check();
  await expect(f.getByRole('status')).toHaveText('1 result');
  await expect(f.getByText('Order Q1043')).toBeVisible();
  await f.getByRole('checkbox', { name: 'Shipped' }).press('Escape');
  await expect(summary).toBeFocused();
  await expect(f.getByRole('checkbox', { name: 'Shipped' })).toBeHidden();
  await expect(frame(page, 38).getByRole('status')).toHaveText('3 results');
  await frame(page, 38).getByLabel('Region', { exact: true }).selectOption('Europe');
  await expect(frame(page, 38).getByText('Alder Systems')).toBeVisible();
  await expect(frame(page, 38).getByText('Northstar Labs')).toBeHidden();
  await frame(page, 25).getByRole('searchbox').fill('warning');
  await expect(frame(page, 25).getByRole('status')).toHaveText('2 results');
});

test('form and action controls produce local intent, never a network operation', async ({ page }) => {
  const request = frame(page, 36);
  const original = page.url();
  await request.getByLabel('HTTP method').selectOption('POST');
  await request.getByLabel('Endpoint path').fill('/v1/example');
  await request.getByRole('button', { name: 'Preview request' }).click();
  await expect(request.getByRole('status')).toHaveText('Request preview: POST /v1/example. No request sent.');
  const project = frame(page, 33);
  await project.getByLabel('Project name').fill('Example workspace');
  await project.getByLabel('Description').fill('Review this local draft');
  await project.getByLabel('Draft visibility').selectOption('Team');
  await project.getByRole('button', { name: 'Review draft' }).click();
  await expect(project.getByRole('status')).toHaveText('Draft reviewed for Team. Nothing saved.');
  await project.getByRole('button', { name: 'Reset' }).click();
  await expect(project.getByLabel('Project name')).toHaveValue('');
  const file = frame(page, 28);
  await file.evaluate((root) =>
    root.addEventListener('questui:addon-intent', (e) => {
      root.dataset.file = e.detail.name;
    }),
  );
  await file.locator('summary').press('Enter');
  await file.getByRole('button', { name: 'Duplicate' }).press('Enter');
  await expect(file.getByRole('status')).toContainText('No external change made.');
  await expect(file).toHaveAttribute('data-file', 'notes.md');
  await expect(file.locator('summary')).toBeFocused();
  expect(page.url()).toBe(original);
});

test('validity, shortcut and password visibility reflect the actual field', async ({ page }) => {
  const handle = frame(page, 24);
  await handle.getByLabel('Workspace handle').fill('a?');
  await expect(handle.getByText('[!] Check format')).toBeVisible();
  await handle.getByLabel('Workspace handle').fill('user_42');
  await expect(handle.getByText('[OK] Format valid')).toBeVisible();
  const f = frame(page, 23);
  await f.getByRole('textbox').fill('Draft a summary');
  await f.getByRole('textbox').press('Alt+Enter');
  await expect(f.getByRole('status')).toContainText('Nothing sent.');
  const password = frame(page, 35);
  await password.getByLabel('Password', { exact: true }).fill('sample');
  await password.getByRole('button', { name: 'Show password' }).press('Enter');
  await expect(password.getByLabel('Password', { exact: true })).toHaveAttribute('type', 'text');
  await password.getByRole('button', { name: 'Hide password' }).press('Enter');
  await expect(password.getByLabel('Password', { exact: true })).toHaveAttribute('type', 'password');
});

test('share controls copy actual text and keep visibility local', async ({ page, context, browserName }) => {
  const f = frame(page, 40);
  await f.getByLabel('Draft visibility').selectOption('Team');
  const link = f.getByLabel('Share link');
  await link.fill('https://example.com/sample');
  if (browserName === 'chromium') {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(page.url()).origin });
    await f.getByRole('button', { name: 'Copy' }).click();
    await expect(f.getByRole('status')).toHaveText('Copied.');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('https://example.com/sample');
  } else {
    await page.evaluate(() =>
      Object.defineProperty(navigator.clipboard, 'writeText', {
        configurable: true,
        value: () => Promise.reject(new DOMException('Denied', 'NotAllowedError')),
      }),
    );
    await f.getByRole('button', { name: 'Copy' }).click();
    await expect(f.getByRole('status')).toContainText('selected for manual copying');
    await expect(link).toBeFocused();
  }
  await expect(f.getByLabel('Draft visibility')).toHaveValue('Team');
  await expect(frame(page, 33).getByLabel('Draft visibility')).toHaveValue('Personal');
});

test('keeps semantic fields and disclosures when JavaScript is disabled', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 820 } });
  try {
    const page = await context.newPage();
    await page.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    await expect(frame(page, 19).getByRole('button', { name: 'Preview prompt' })).toBeDisabled();
    await expect(frame(page, 35).getByRole('button', { name: 'Show password' })).toBeHidden();
    await expect(frame(page, 27).getByLabel('Domain name')).toHaveAccessibleDescription(/https/);
    const details = frame(page, 22).locator('summary');
    await details.press('Enter');
    await expect(frame(page, 22).getByText(/does not connect to the endpoint/)).toBeVisible();
    const controls = frame(page, 40).locator('.tui-input-group');
    expect(await controls.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  } finally {
    await context.close();
  }
});
