import { expect, test } from '@playwright/test';
const path = process.env.REUI_CRUMB_TEST_URL ?? '/reference-variants/';
const frame = (p, n) => p.locator('[data-variant-frame="reui-breadcrumb-' + n + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('basic and router-link paths use anchors and a single current-page label', async ({ page }) => {
  for (const n of [1, 3]) {
    const f = frame(page, n);
    await expect(f.locator('[aria-current=page]')).toHaveCount(1);
    const link = f.getByRole('link', { name: 'Components' });
    const href = await link.getAttribute('href');
    await link.press('Enter');
    expect(new URL(page.url()).hash).toBe(href);
    await expect(f.getByText('Sample destination: Components')).toBeVisible();
  }
});
test('overflow is a native disclosure and links to real local anchors', async ({ page }) => {
  const f = frame(page, 2),
    summary = f.locator('summary');
  await summary.press('Enter');
  await expect(f.locator('details')).toHaveAttribute('open', '');
  const link = f.getByRole('link', { name: 'Themes' });
  await link.press('Enter');
  await expect(f.getByText('Sample destination: Themes')).toBeVisible();
  await summary.press('Enter');
  await expect(link).toBeHidden();
});
test('static omission does not create an interactive control; separators are decorative', async ({ page }) => {
  const f = frame(page, 6);
  await expect(f.getByText('Intermediate levels omitted')).toHaveCount(1);
  await expect(f.locator('summary,button')).toHaveCount(0);
  for (const [n, mark] of [
    [4, '/'],
    [8, '»'],
    [13, '│'],
  ])
    await expect(frame(page, n).locator('nav [aria-hidden=true]').first()).toHaveText(mark);
});
test('decorated crumbs keep names, counts, and current project metadata', async ({ page }) => {
  const home = frame(page, 12).getByRole('link', { name: 'Home', exact: true });
  await expect(home).toBeVisible();
  await expect(home).toHaveAccessibleName('Home');
  await expect(frame(page, 11).getByRole('link', { name: /Inbox.*3/ })).toBeVisible();
  const doc = frame(page, 15);
  await expect(doc.locator('[aria-current=page]')).toContainText('agents.md');
  await expect(doc.getByRole('link', { name: /Project.*project@example.test/ })).toBeVisible();
});
test('mobile document and framed breadcrumbs reflow without page overflow', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const n of [7, 10, 14, 15])
    expect(await frame(page, n).evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  await expect(frame(page, 14).locator('[aria-current=page]')).toHaveText('Settings');
});
test('links and overflow still work without scripting', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  try {
    const p = await ctx.newPage();
    await p.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const f = frame(p, 2);
    await f.locator('summary').press('Enter');
    await f.getByRole('link', { name: 'Documentation' }).press('Enter');
    await expect(f.getByText('Sample destination: Documentation')).toBeVisible();
  } finally {
    await ctx.close();
  }
});
