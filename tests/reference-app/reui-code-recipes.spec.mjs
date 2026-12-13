import { expect, test } from '@playwright/test';
const path = process.env.REUI_CODE_TEST_URL ?? '/reference-variants/';
const frame = (p, n) => p.locator('[data-variant-frame="reui-code-block-' + n + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('basic source has a real code block and exact multiline clipboard text', async ({
  page,
  context,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', 'clipboard readback permissions are exercised in Chromium');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const f = frame(page, 1);
  await f.getByRole('button', { name: 'Copy source' }).press('Enter');
  await expect(f.getByRole('status')).toHaveText('Copied source.');
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain('export function total');
  expect(copied.split('\n')).toHaveLength(4);
});
test('local stream and chat replay live code lines', async ({ page }) => {
  for (const n of [3, 4]) {
    const f = frame(page, n);
    await f.getByRole('button', { name: 'Replay sample stream' }).press('Enter');
    await expect(f.getByRole('status')).toContainText('stream complete');
    expect(await f.locator('[data-line]').count()).toBeGreaterThan(2);
  }
});
test('diff, highlight and walkthrough lines show distinct original states', async ({ page }) => {
  const diff = frame(page, 6);
  await expect(diff.locator('[data-diff=add]')).toHaveCount(1);
  await expect(diff.locator('[data-diff=remove]')).toHaveCount(1);
  const walk = frame(page, 8);
  await walk.getByRole('button', { name: 'Result', exact: true }).press('Enter');
  await expect(walk.locator('[data-line="4"][data-marked]')).toBeVisible();
  await expect(frame(page, 7).locator('[data-highlight=true]')).toHaveCount(2);
});
test('search marks matches and step navigation selects one result', async ({ page }) => {
  const f = frame(page, 13);
  await f.getByLabel('Search in file').fill('input');
  await expect(f.getByRole('status')).toHaveText('2 matching lines.');
  await f.getByRole('button', { name: 'Next match' }).press('Enter');
  await expect(f.getByRole('status')).toHaveText('Match 1 of 2.');
  await expect(f.locator('[data-marked]')).toHaveCount(1);
});
test('file switching, wrapping, and folding affect the rendered code', async ({ page }) => {
  const files = frame(page, 14);
  await files.getByRole('button', { name: 'totals.ts' }).press('Enter');
  await expect(files.locator('code')).toContainText('function total');
  const wrap = frame(page, 17);
  await wrap.getByRole('button', { name: 'Wrap lines' }).press('Enter');
  await expect(wrap.getByRole('button', { name: 'Wrap lines' })).toHaveAttribute('aria-pressed', 'false');
  const fold = frame(page, 23);
  await fold.getByRole('button', { name: 'Fold lines 4–20' }).press('Enter');
  await expect(fold.locator('[data-line="10"]')).toBeHidden();
  await fold.getByRole('button', { name: 'Expand all' }).press('Enter');
  await expect(fold.locator('[data-line="10"]')).toBeVisible();
});
test('patch decisions and the suggested fix are local previews', async ({ page }) => {
  const review = frame(page, 22);
  await review.getByRole('button', { name: 'Accept sample patch' }).press('Enter');
  await expect(review.locator('code')).toContainText('value.trim()');
  await expect(review.getByRole('status')).toContainText('accepted locally');
  await review.getByRole('button', { name: 'Reject sample patch' }).press('Enter');
  await expect(review.locator('code')).not.toContainText('value.trim()');
  const fix = frame(page, 24);
  await fix.getByRole('button', { name: 'Apply sample fix' }).press('Enter');
  await expect(fix.locator('code')).toContainText('Number.isFinite');
});
test('patch download and line refs are actionable', async ({ page }) => {
  const patch = frame(page, 18);
  const downloadPromise = page.waitForEvent('download');
  await patch.getByRole('button', { name: 'Download patch' }).click();
  expect((await downloadPromise).suggestedFilename()).toBe('sample.patch');
  const refs = frame(page, 25);
  await refs.getByRole('combobox', { name: 'Line', exact: true }).selectOption('3');
  await refs.getByRole('button', { name: 'Add reference' }).press('Enter');
  await expect(refs.getByRole('list', { name: 'Line references' })).toContainText('workspace.ts:3');
  await refs.getByRole('button', { name: 'Remove reference to line 3' }).press('Enter');
  await expect(refs.getByRole('list', { name: 'Line references' })).not.toContainText('workspace.ts:3');
});
test('ANSI is decoded as semantic output and code survives without scripts', async ({ page, browser, baseURL }) => {
  const f = frame(page, 27);
  await expect(f.locator('[data-ansi=success]')).toHaveText('PASS');
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  try {
    const p = await ctx.newPage();
    await p.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    await expect(frame(p, 1).locator('code')).toContainText('function total');
    await expect(frame(p, 1).getByRole('button', { name: 'Copy source' })).toHaveCount(0);
  } finally {
    await ctx.close();
  }
});
