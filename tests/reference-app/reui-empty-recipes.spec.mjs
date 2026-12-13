import { expect, test } from '@playwright/test';
const path = process.env.REUI_EMPTY_TEST_URL ?? '/reference-variants/';
const frame = (p, n) => p.locator('[data-variant-frame="reui-empty-' + n + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('empty search can retry, show matching local pages, and reveal help', async ({ page }) => {
  const f = frame(page, 2);
  await f.getByRole('button', { name: 'Try again' }).press('Enter');
  const field = f.getByRole('searchbox', { name: 'Search sample pages' });
  await expect(field).toBeFocused();
  await field.fill('doc');
  await f.getByRole('button', { name: 'Search', exact: true }).press('Enter');
  await expect(f.getByRole('status')).toHaveText('Sample pages: Documents');
  await f.getByRole('button', { name: 'Search help' }).press('Enter');
  await expect(f.getByText(/No message goes to support/)).toBeVisible();
});
test('named local drafts do not send a request and use the selected event date', async ({ page }) => {
  const f = frame(page, 20);
  await f.getByRole('button', { name: 'Create event' }).press('Enter');
  await f.getByLabel('Event title').fill('Design walkthrough');
  await f.getByLabel('Event date').fill('2026-12-18');
  await f.getByRole('button', { name: 'Preview local draft' }).press('Enter');
  await expect(f.getByRole('status')).toContainText('Design walkthrough on 2026-12-18');
  await expect(f.getByRole('status')).toContainText('Nothing was sent');
});
test('file picker reports selected file names without uploads', async ({ page }) => {
  const f = frame(page, 6);
  await f
    .getByLabel('Choose files')
    .setInputFiles({ name: 'sample.txt', mimeType: 'text/plain', buffer: Buffer.from('local sample') });
  await expect(f.getByRole('status')).toContainText('sample.txt');
  await expect(f.getByRole('status')).toContainText('Nothing was uploaded');
});
test('payment preview does not collect card details', async ({ page }) => {
  const f = frame(page, 18);
  await f.getByRole('button', { name: 'Add payment method' }).press('Enter');
  await expect(f.getByText(/No payment details are requested/)).toBeVisible();
  await expect(f.locator('input')).toHaveCount(0);
});
test('decorative artwork stays outside the name of the empty state', async ({ page }) => {
  const f = frame(page, 19);
  await expect(f.getByRole('heading', { name: 'No integrations', exact: true })).toBeVisible();
  await expect(f.locator('.art')).toHaveAttribute('aria-hidden', 'true');
  await f.getByRole('button', { name: 'Browse integrations' }).press('Enter');
  await expect(f.getByText('Calendar feed', { exact: true })).toBeVisible();
});
test('no-script empty content is readable without dead controls', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 820 } });
  try {
    const p = await ctx.newPage();
    await p.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const f = frame(p, 13);
    await expect(f.getByRole('heading', { name: 'No automations yet' })).toBeVisible();
    await expect(f.getByRole('button', { name: 'Create new automation' })).toHaveCount(0);
    expect(await f.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  } finally {
    await ctx.close();
  }
});
