import { expect, test } from '@playwright/test';
const path = process.env.REUI_PROCESS_TEST_URL ?? '/reference-variants/';
const f = (page, family, i) => page.locator('[data-variant-frame="reui-' + family + '-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('timeline announces its active step, named timestamps, and horizontal scroller', async ({ page }) => {
  const base = f(page, 'timeline', 1);
  await expect(base.locator('[aria-current=step]')).toContainText('Build the layout');
  const rail = f(page, 'timeline', 8).getByRole('region', { name: 'Horizontal timeline milestones' });
  await rail.focus();
  await expect(rail).toBeFocused();
  await expect(f(page, 'timeline', 9).locator('time').first()).toHaveAttribute('datetime', '09:00');
});
test('milestone links and disclosures work without JS', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const timeline = f(page, 'timeline', 7);
    await timeline.getByRole('link', { name: 'Read sample milestone' }).first().press('Enter');
    await expect(timeline.getByText('Component catalog: sample milestone notes.')).toBeVisible();
  } finally {
    await context.close();
  }
});
test('streaming run settles progress locally and approval never leaves the example', async ({ page }) => {
  const stream = f(page, 'trace', 2);
  await stream.getByRole('button', { name: 'Run local preview' }).press('Enter');
  await expect(stream.getByRole('progressbar', { name: 'Sample progress' })).toHaveAttribute('value', '100');
  await expect(stream.getByRole('status')).toContainText('Nothing was sent.');
  const approval = f(page, 'trace', 5);
  await approval.getByRole('button', { name: 'Decline sample' }).press('Enter');
  await expect(approval.getByRole('status')).toHaveText('Declined in this preview. Nothing was changed.');
});
test('trace sources and sample error states are visible and distinct', async ({ page }) => {
  const source = f(page, 'trace', 6);
  await source.getByRole('link', { name: 'Keyboard review note' }).press('Enter');
  await expect(source.getByText('Keyboard review note: local example.')).toBeVisible();
  const error = f(page, 'trace', 11);
  await expect(error.getByText('[ERROR]', { exact: true })).toHaveCount(2);
  await expect(f(page, 'trace', 18).getByRole('meter', { name: 'Checks passed' })).toHaveAttribute('value', '8');
});
test('Gantt task list supports keyboard reordering and retains focus', async ({ page }) => {
  const area = f(page, 'gantt', 5),
    button = area.getByRole('button', { name: 'Move Reference adapters up' });
  await button.press('Enter');
  await expect(area.locator('[data-process-row]').first()).toContainText('Reference adapters');
  await expect(button).toBeFocused();
});
test('Gantt settings reveal baseline and working day schedule is semantically labeled', async ({ page }) => {
  const settings = f(page, 'gantt', 4);
  await settings.locator('summary').filter({ hasText: 'Timeline settings' }).press('Enter');
  await settings.getByRole('checkbox', { name: 'Show baseline' }).check();
  await expect(settings.getByText('Planned baseline')).toBeVisible();
  const working = f(page, 'gantt', 11).getByRole('table', { name: 'Working-day calendar' });
  await expect(working.getByRole('columnheader', { name: 'Window' })).toBeVisible();
});
