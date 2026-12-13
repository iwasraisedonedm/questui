import { expect, test } from '@playwright/test';

test.setTimeout(50_000);
const path = process.env.REUI_STEP_TEST_URL ?? '/reference-variants/';
const frame = (page, n) => page.locator('[data-variant-frame="reui-stepper-' + n + '"]');
const stage = (f, n) => f.locator('[data-step="' + n + '"]');
test.beforeEach(async ({ page }) => {
  await page.goto(path, { waitUntil: 'domcontentloaded' });
});

test('stage button updates one current step and panel while retaining local focus', async ({ page }) => {
  const f = frame(page, 1);
  await expect(stage(f, 2)).toHaveAttribute('aria-current', 'step');
  await stage(f, 3).press('Enter');
  await expect(stage(f, 3)).toHaveAttribute('aria-current', 'step');
  await expect(stage(f, 3)).toBeFocused();
  await expect(f.getByRole('heading', { name: 'Review', exact: true })).toBeVisible();
  await expect(f.getByRole('heading', { name: 'Configure', exact: true })).toBeHidden();
  await expect(stage(frame(page, 2), 2)).toHaveAttribute('aria-current', 'step');
});

test('controlled integrations can decline an intent then advance without a focus jump', async ({ page }) => {
  const f = frame(page, 4);
  const root = f.locator('tui-reui-stepper');
  await root.evaluate((el) =>
    el.addEventListener('questui:step-change', (event) => {
      event.preventDefault();
      el.dataset.requested = event.detail.step;
    }),
  );
  await f.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  await expect(root).toHaveAttribute('data-requested', '3');
  await expect(stage(f, 2)).toHaveAttribute('aria-current', 'step');
  await root.evaluate((el) => {
    el.dataset.current = '3';
  });
  await expect(stage(f, 3)).toHaveAttribute('aria-current', 'step');
  await expect(f.getByRole('heading', { name: 'Review', exact: true })).toBeVisible();
});

test('vertical walkthrough finishes only locally and can return to the last stage', async ({ page }) => {
  const f = frame(page, 15);
  await f.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  await expect(f.getByRole('heading', { name: 'Review', exact: true })).toBeFocused();
  await f.getByRole('button', { name: 'Finish', exact: true }).press('Enter');
  await expect(f.getByRole('heading', { name: 'All steps reviewed' })).toBeFocused();
  await expect(f.getByText(/No external changes were made/)).toBeVisible();
  await expect(f.locator('[data-controls-list] [aria-current=step]')).toHaveCount(0);
  await f.getByRole('button', { name: 'Previous', exact: true }).press('Enter');
  await expect(stage(f, 3)).toHaveAttribute('aria-current', 'step');
});

test('processing is explicit, not a simulated timer, and segmented actions are bounded', async ({ page }) => {
  const busy = frame(page, 3);
  await expect(busy.getByText('Illustrated processing state')).toBeVisible();
  await expect(stage(busy, 2).locator('[data-mark-display]')).toHaveText('…');
  const f = frame(page, 12);
  await expect(f.getByRole('button', { name: 'Previous', exact: true })).toBeDisabled();
  await f.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  await f.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  await expect(f.getByRole('button', { name: 'Next', exact: true })).toBeDisabled();
  await expect(stage(f, 3)).toHaveAttribute('aria-current', 'step');
  await expect(stage(busy, 2)).toHaveAttribute('aria-current', 'step');
});

test('timeline reveals actual stage facts and scrolls the track under local control', async ({ page }) => {
  const f = frame(page, 18);
  await expect(f.getByText('West loop')).toBeVisible();
  await f.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  await expect(f.getByText('8 of 8')).toBeVisible();
  await expect(f.getByRole('heading', { name: 'Delivery', exact: true })).toBeFocused();
  await f.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  await expect(f.getByText('62%')).toBeVisible();
  await expect
    .poll(() =>
      stage(f, 5).evaluate((button) => {
        const rect = button.getBoundingClientRect();
        const rail = button.closest('ol').getBoundingClientRect();
        return rect.right <= rail.right + 1 && rect.left >= rail.left - 1;
      }),
    )
    .toBe(true);
});

test('without scripting the native ordered route and every panel remain readable', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 820 } });
  try {
    const page = await context.newPage();
    await page.goto(new URL(path, baseURL).href, { waitUntil: 'domcontentloaded' });
    const f = frame(page, 16);
    await expect(f.getByRole('navigation', { name: 'Delivery route', exact: true })).toBeVisible();
    await expect(f.getByRole('heading', { name: 'North depot', exact: true })).toBeVisible();
    await expect(f.getByRole('heading', { name: 'South depot', exact: true })).toBeVisible();
    await expect(f.getByRole('button', { name: 'Next', exact: true })).toBeHidden();
    expect(await f.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  } finally {
    await context.close();
  }
});
