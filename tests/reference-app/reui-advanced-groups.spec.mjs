import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const frame = (page, n) => page.locator('[data-variant-frame="reui-button-group-' + n + '"]');
test.beforeEach(async ({ page }) => page.goto('/reference-variants/', { waitUntil: 'domcontentloaded' }));
test('native radio groups keep keyboard selection local', async ({ page }) => {
  const view = frame(page, 24);
  const grid = view.getByRole('radio', { name: 'Grid' });
  await grid.press('ArrowRight');
  await expect(view.getByRole('radio', { name: 'List' })).toBeChecked();
  await expect(frame(page, 32).getByRole('radio', { name: 'Grid' })).toBeChecked();
});
test('task status and query combine without leaking to other inputs', async ({ page }) => {
  const panel = frame(page, 27);
  await panel.getByLabel('Status', { exact: true }).selectOption('Completed');
  await expect(panel.getByRole('listitem')).toHaveText('Close release · Completed');
  await panel.getByRole('searchbox', { name: 'Search tasks' }).fill('missing');
  await expect(panel.getByText('No tasks match.')).toBeVisible();
});
test('range plus/minus, mute, and native keypad update local values', async ({ page }) => {
  const volume = frame(page, 28);
  const slider = volume.getByRole('slider', { name: 'Volume' });
  await slider.press('ArrowRight');
  await expect(slider).toHaveValue('55');
  await volume.getByRole('button', { name: 'Mute', exact: true }).press('Enter');
  await expect(volume.getByText('Muted', { exact: true })).toBeVisible();
  await expect(volume.getByRole('button', { name: 'Mute', exact: true })).toHaveAttribute('aria-pressed', 'true');
  const zoom = frame(page, 37);
  await zoom.getByRole('button', { name: 'Zoom in' }).press('Enter');
  await expect(zoom.getByRole('slider', { name: 'Zoom' })).toHaveValue('105');
});
test('independent service selectors, stage and pagination preserve focus and state', async ({ page }) => {
  const service = frame(page, 54);
  const selectors = service.locator('summary');
  await selectors.nth(0).press('Enter');
  await service.getByRole('button', { name: 'Billing', exact: true }).press('Enter');
  await expect(selectors.nth(0)).toBeFocused();
  await expect(selectors.nth(0)).toContainText('Billing');
  await expect(selectors.nth(1)).toContainText('Production');
  await selectors.nth(2).press('Enter');
  await service.getByRole('button', { name: 'v2', exact: true }).press('Escape');
  await expect(selectors.nth(2)).toBeFocused();
  const stage = frame(page, 44);
  await stage.getByRole('button', { name: 'Next stage' }).press('Enter');
  await expect(stage.getByText('Qualified · Stage 2 of 5')).toBeVisible();
  const pageGroup = frame(page, 35);
  await pageGroup.getByRole('button', { name: '3', exact: true }).press('Enter');
  await expect(pageGroup.getByRole('button', { name: '3', exact: true })).toHaveAttribute('aria-current', 'page');
});
test('publishing and payout controls expose intent only', async ({ page }) => {
  const controls = frame(page, 53);
  await controls.evaluate((node) =>
    node.addEventListener('tui-button-group-action', (event) => {
      node.setAttribute('data-intent', JSON.stringify(event.detail));
    }),
  );
  await controls.locator('summary').first().press('Enter');
  await controls.getByRole('button', { name: 'Schedule', exact: true }).press('Enter');
  await controls.getByRole('button', { name: 'Publish', exact: true }).press('Enter');
  await expect(controls).toHaveAttribute(
    'data-intent',
    JSON.stringify({ action: 'Publish', selections: { 'More publish options': 'Schedule' } }),
  );
  await expect(controls.getByText(/No external action ran/)).toBeVisible();
});
test('local media and attachment use real assets', async ({ page }) => {
  const media = frame(page, 38);
  const audio = media.locator('audio');
  await expect.poll(() => audio.evaluate((node) => node.duration)).toBe(3);
  await audio.evaluate((node) =>
    node.addEventListener(
      'playing',
      () => {
        const button = node.parentElement.querySelector('[data-command="Play"]');
        node.setAttribute('data-playback-confirmed', String(!node.paused && button.textContent === 'Pause'));
      },
      { once: true },
    ),
  );
  await media.getByRole('button', { name: 'Play', exact: true }).press('Enter');
  await expect(audio).toHaveAttribute('data-playback-confirmed', 'true');
  const result = page.waitForEvent('download');
  await frame(page, 56)
    .getByRole('link', { name: /Q4 product roadmap/ })
    .press('Enter');
  const download = await result;
  expect(download.suggestedFilename().replaceAll('_', ' ')).toBe('Q4 product roadmap.txt');
  expect(await readFile(await download.path(), 'utf8')).toContain('Validate intake filters');
});
