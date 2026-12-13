import { expect, test } from '@playwright/test';

test.setTimeout(50_000);
const path = process.env.REUI_STEP_TEST_URL ?? '/reference-variants/';
const frame = (page, n) => page.locator('[data-variant-frame="reui-stepper-' + n + '"]');
const advance = (f) => f.getByRole('button', { name: 'Next', exact: true }).press('Enter');
test.beforeEach(async ({ page }) => {
  await page.goto(path, { waitUntil: 'domcontentloaded' });
});

test('purchase order previews are separate from its check progression', async ({ page }) => {
  const f = frame(page, 20);
  await expect(f.locator('[data-step="1"]')).toHaveAttribute('aria-current', 'step');
  await f
    .locator('summary')
    .filter({ hasText: /^More$/ })
    .first()
    .press('Enter');
  await f.getByRole('link', { name: 'Schedule payment' }).press('Enter');
  await expect(f.getByRole('heading', { name: 'Schedule payment' })).toBeVisible();
  await expect(f.locator('[data-step="1"]')).toHaveAttribute('aria-current', 'step');
  await advance(f);
  await expect(f.getByRole('heading', { name: '3-way line match', exact: true })).toBeFocused();
  await advance(f);
  await advance(f);
  await expect(f.getByRole('heading', { name: 'Document validation', exact: true })).toBeFocused();
  await expect(f.locator('[data-step="4"]')).toHaveAttribute('aria-current', 'step');
  await expect(f.locator('[data-step="4"]')).toBeVisible();
  await expect(f.locator('section:not([hidden])').getByText('PO-2026-10001 / 3WIM')).toBeVisible();
});

test('security groups retain focused direct links and provide local-only completion', async ({ page }) => {
  const f = frame(page, 21);
  const active = f.locator('[aria-current=step]');
  await expect(active).toContainText('Suspicious Activity');
  await f.getByRole('link', { name: /Network Anomalies/ }).press('Enter');
  await expect(active).toBeFocused();
  await advance(f);
  await expect(f.getByRole('heading', { name: 'Critical CVEs', exact: true })).toBeFocused();
  const root = f.locator('tui-reui-step-groups');
  await root.evaluate((el) => {
    el.dataset.current = String(el.querySelectorAll('[data-step]').length);
  });
  await f.getByRole('button', { name: 'Finish', exact: true }).press('Enter');
  await expect(f.getByRole('heading', { name: 'Review complete' })).toBeFocused();
  await expect(active).toHaveCount(0);
});

test('both task layouts move across closed phase boundaries', async ({ page }) => {
  for (const n of [43, 44]) {
    const f = frame(page, n);
    await expect(f.getByRole('heading', { name: 'Apply Changes', exact: true })).toBeVisible();
    const phase = f.locator('summary').filter({ hasText: 'Implementation' });
    await phase.press('Enter');
    await expect(f.getByRole('link', { name: /Apply Changes/ })).toBeHidden();
    await advance(f);
    await expect(f.getByRole('heading', { name: 'Run Workflow', exact: true })).toBeFocused();
    await expect(f.getByRole('link', { name: /Run Workflow/ })).toBeVisible();
    await advance(f);
    await advance(f);
    await expect(f.getByRole('heading', { name: 'Run Tests', exact: true })).toBeFocused();
    await expect(f.getByRole('link', { name: /Run Tests/ })).toHaveAttribute('aria-current', 'step');
  }
});

test('timed tracks do not announce unreached checkpoint times', async ({ page }) => {
  for (const [n, initial, later] of [
    [26, '11:09', '13:06'],
    [27, '11:27', '11:46'],
  ]) {
    const f = frame(page, n);
    await expect(f.locator('[aria-current=step] time')).toHaveText(initial);
    const laterTime = f.locator('nav time[datetime="' + later + '"]');
    await expect(laterTime).toBeHidden();
    await advance(f);
    await expect(laterTime).toBeVisible();
    await expect(f.locator('section:not([hidden]) time')).toHaveText(later);
  }
});

test('freight stages show their location, distance or stop facts; mobile stays in bounds', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 820 });
  const truck = frame(page, 30);
  await expect(truck.locator('section:not([hidden])').getByText('2,375 km')).toBeVisible();
  await advance(truck);
  await expect(truck.getByText('2,890 km')).toBeVisible();
  const ship = frame(page, 36);
  await expect(ship.getByText('+1 day')).toBeVisible();
  await advance(ship);
  await expect(ship.getByText('ECT Delta')).toBeVisible();
  for (const n of [19, 20, 27, 30, 33, 36, 38, 43, 44]) {
    const root = frame(page, n).locator('tui-reui-stepper,tui-reui-step-groups');
    expect(await root.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  }
});

test('native disclosures and linked content work without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const f = frame(page, 43);
    await f.locator('summary').filter({ hasText: 'Scope Alignment' }).press('Enter');
    const leaf = f.getByRole('link', { name: 'Agree on Scope', exact: true });
    const hash = await leaf.getAttribute('href');
    await leaf.press('Enter');
    expect(new URL(page.url()).hash).toBe(hash);
    await expect(f.getByRole('heading', { name: 'Agree on Scope', exact: true })).toBeVisible();
    await expect(f.getByRole('button', { name: 'Next', exact: true })).toBeHidden();
  } finally {
    await context.close();
  }
});
