import { expect, test } from '@playwright/test';
const path = process.env.REUI_FILE_TYPE_TEST_URL ?? '/reference-variants/';
const f = (page, i) => page.locator('[data-variant-frame="reui-file-type-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('common glyphs name file formats and category captions are not duplicated', async ({ page }) => {
  const common = f(page, 1);
  await expect(common.getByText('PDF', { exact: true })).toBeVisible();
  await expect(common.getByText('HTML', { exact: true })).toBeVisible();
  await expect(f(page, 4).getByText('Presentation', { exact: true })).toBeVisible();
});
test('catalogue switches all labels with native radios', async ({ page }) => {
  const all = f(page, 5);
  await all.getByRole('radio', { name: 'mono' }).check();
  expect(await all.locator('[data-file-treatment="mono"]').count()).toBeGreaterThan(50);
  await expect(all.locator('[data-file-treatment="outline"]')).toHaveCount(0);
});
test('classifier handles path casing, MIME, URL fragments, and neutral fallback', async ({ page }) => {
  const resolver = f(page, 9),
    input = resolver.getByRole('textbox', { name: 'File name, path, or MIME type' }),
    answer = resolver.getByRole('status');
  const cases = [
    ['photos/IMG.HEIC', 'HEIC · Image'],
    ['video/quicktime', 'MOV · Video'],
    ['assets/', 'DIR · Folder'],
    ['https://example.com/data.csv?v=2#x', 'CSV · Spreadsheet'],
    ['notes.unknown', 'UNKNOWN · File'],
    ['', 'FILE · Blank'],
  ];
  for (const [value, text] of cases) {
    await input.fill(value);
    await expect(answer).toHaveText(text);
  }
  await resolver.getByRole('button', { name: '.env.local', exact: true }).press('Enter');
  await expect(answer).toHaveText('ENV · Config');
  await expect(input).toBeFocused();
});
test('file sorting and queue completion change only the sample', async ({ page }) => {
  const browser = f(page, 6);
  await browser.getByRole('combobox', { name: 'Sort samples' }).selectOption('name');
  await expect(browser.locator('[data-file-index]').first()).toContainText('assets/');
  const queue = f(page, 8);
  await queue.getByRole('button', { name: 'Finish sample Release package.zip' }).click();
  await expect(queue.getByRole('progressbar', { name: 'Release package.zip sample progress' })).toHaveAttribute(
    'value',
    '100',
  );
  await expect(queue.getByRole('status')).toContainText('Release package.zip sample finished.');
});
test('export picker previews the chosen type without a request', async ({ page }) => {
  const form = f(page, 12);
  await form.getByRole('radio', { name: 'CSV' }).check();
  await form.getByRole('button', { name: 'Preview export' }).press('Enter');
  await expect(form.getByRole('status')).toContainText('CSV selected. No file was sent.');
});
test('repo names and local attachment links work without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const repo = f(page, 15);
    await expect(repo.getByText('Dockerfile', { exact: true })).toBeVisible();
    await expect(repo.getByText('DOCKER', { exact: true })).toBeVisible();
    const attachment = f(page, 7);
    await attachment.getByRole('link', { name: 'View sample Proof of concept.pdf' }).press('Enter');
    await expect(attachment.getByText('Proof of concept.pdf: local attachment preview only.')).toBeVisible();
  } finally {
    await context.close();
  }
});
