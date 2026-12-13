import { expect, test } from '@playwright/test';
const panel = (page) => page.locator('[data-elements-preview]');
test('actual local diff removes, adds and filters literal lines', async ({ page }) => {
  await page.goto('/elements/prompt-diff/');
  const p = panel(page);
  await p.getByLabel('Original text').fill('first\nold\nlast');
  await p.getByLabel('Revised text').fill('first\nnew\nlast');
  await p.getByRole('button', { name: 'Compare local text' }).click();
  await expect(p.getByRole('status')).toHaveText('1 added, 1 removed. Compared locally.');
  await p.getByRole('checkbox', { name: 'Changes only' }).check();
  await expect(p.locator('[data-diff="equal"]')).toHaveCount(0);
  await expect(p.locator('[data-diff="insert"]')).toContainText('new');
});
test('latency meter shows exact fixture value and maximum by selected stage', async ({ page }) => {
  await page.goto('/elements/latency-meter/');
  const p = panel(page);
  await p.getByLabel('Measured stage').selectOption({ label: 'Verification' });
  await expect(p.locator('[data-meter]')).toHaveAttribute('value', '81');
  await expect(p.locator('[data-meter]')).toHaveAttribute('max', '120');
  await expect(p.getByRole('status')).toHaveText('Verification: 81 ms of a 120 ms sample limit.');
});
test('local stream pauses rather than pretending the remaining chunks arrived', async ({ page }) => {
  await page.clock.install();
  await page.goto('/elements/stream-debugger/');
  const p = panel(page);
  await p.getByRole('button', { name: 'Start local sample' }).click();
  await page.clock.runFor(300);
  await p.getByRole('button', { name: 'Pause local sample' }).click();
  await page.clock.runFor(900);
  await expect(p.getByRole('list', { name: 'Local chunk log' }).getByRole('listitem')).toHaveCount(1);
  await p.getByRole('button', { name: 'Resume local sample' }).click();
  await page.clock.runFor(600);
  await expect(p.getByRole('status')).toHaveText('Local stream complete.');
  await expect(p.getByRole('list', { name: 'Local chunk log' }).getByRole('listitem')).toHaveCount(3);
});
