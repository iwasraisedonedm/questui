import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

async function open(page, slug = 'terminal-workspace') {
  await page.goto('/srcl/' + slug + '/');
  const root = page.locator('[data-srcl-preview]');
  await expect(root.getByRole('heading', { level: 2 }).first()).toBeVisible();
  return root;
}

test('relay selection changes readings and a keyboard menu action changes the signal', async ({ page }) => {
  const root = await open(page);
  const west = root.getByRole('radio', { name: /West relay/ });
  await west.focus();
  await west.press('ArrowDown');
  await expect(root.getByRole('radio', { name: /East relay/ })).toBeChecked();
  await expect(root.locator('[data-latency]')).toHaveText('32 ms');
  await expect(root.getByLabel('Signal pattern')).toHaveValue('scope');
  const signal = root.getByRole('button', { name: 'Signal', exact: true });
  await signal.press('ArrowDown');
  const pattern = root.getByRole('menuitem', { name: 'Pattern', exact: true });
  await expect(pattern).toBeFocused();
  await pattern.press('ArrowRight');
  const pulse = root.getByRole('menuitem', { name: 'Pulse trace', exact: true });
  await expect(pulse).toBeFocused();
  await pulse.press('End');
  const bins = root.getByRole('menuitem', { name: 'Channel bars', exact: true });
  await expect(bins).toBeFocused();
  await bins.press('Enter');
  await expect(root.getByLabel('Signal pattern')).toHaveValue('bins');
  await expect(signal).toBeFocused();
});

test('snapshot downloads real selected relay JSON and About restores menu focus', async ({ page }) => {
  const root = await open(page);
  await root.getByRole('radio', { name: /North relay/ }).check();
  const session = root.getByRole('button', { name: 'Session', exact: true });
  await session.click();
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    root.getByRole('menuitem', { name: 'Export snapshot' }).click(),
  ]);
  expect(file.suggestedFilename()).toBe('signal-north.json');
  expect(JSON.parse(await readFile(await file.path(), 'utf8'))).toEqual({
    relay: 'north',
    rate: '12/min',
    latency: '48 ms',
    queued: 0,
    status: 'IDLE',
  });
  await session.click();
  await root.getByRole('menuitem', { name: 'About this workspace' }).click();
  await expect(root.getByRole('dialog', { name: 'About Signal Desk' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(session).toBeFocused();
});

test('animation starts paused, steps, plays and stops', async ({ page }) => {
  const root = await open(page, 'ascii-canvas');
  const image = root.locator('[data-plot]');
  const marker = root.locator('[data-frame-marker]');
  const initial = await image.textContent();
  await expect(marker).toHaveText('FRAME 01 / 12');
  await root.getByRole('button', { name: 'Step frame' }).click();
  await expect(marker).toHaveText('FRAME 02 / 12');
  await expect(image).not.toHaveText(initial ?? '');
  await root.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(marker).not.toHaveText('FRAME 02 / 12');
  await root.getByRole('button', { name: 'Pause', exact: true }).click();
  await expect(root.getByRole('status')).toHaveText(/Paused at frame/);
  await root.getByLabel('Signal pattern').selectOption('scope');
  await expect(marker).toHaveText('FRAME 01 / 12');
  await expect(root.locator('[data-description]')).toContainText('two-ring sweep');
});

test('pane slider and pointer handle adjust the same layout', async ({ page }) => {
  await page.setViewportSize({ width: 1240, height: 900 });
  const root = await open(page, 'resizable-layout');
  const range = root.getByRole('slider', { name: 'Pane width' });
  await range.press('ArrowRight');
  await expect(range).toHaveValue('37');
  const handle = await root.locator('[data-pane-handle]').boundingBox();
  expect(handle).toBeTruthy();
  await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2);
  await page.mouse.down();
  await page.mouse.move(handle.x + handle.width / 2 + 48, handle.y + handle.height / 2, { steps: 8 });
  await page.mouse.up();
  await expect.poll(async () => Number(await range.inputValue())).toBeGreaterThan(37);
  await page.setViewportSize({ width: 320, height: 900 });
  await expect(range).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('fixture data and static canvas are readable without fake actions', async ({ page }) => {
    const root = await open(page);
    await expect(root.getByRole('radio', { name: /West relay/ })).toBeDisabled();
    await expect(root.locator('[data-rate]')).toHaveText('240/min');
    await expect(root.locator('[data-description]')).toContainText('sampled signal line');
    await expect(root.getByRole('button', { name: 'Play' })).toHaveCount(0);
  });
});
