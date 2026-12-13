import { expect, test } from '@playwright/test';

async function load(page, slug) {
  await page.goto('/opentui/' + slug + '/');
  return page.locator('[data-opentui-preview]');
}

test('ASCII redraws for edits and face selection without losing original text', async ({ page }) => {
  const root = await load(page, 'ascii-font');
  const field = root.getByRole('textbox', { name: 'Banner text' });
  const art = root.locator('[data-art]');
  const before = (await art.textContent()) ?? '';
  await field.fill('GO Ω');
  await expect(root.locator('[data-cleartext]')).toHaveText('GO Ω');
  await expect(art).not.toHaveText(before);
  await root.getByRole('combobox', { name: 'Glyph style' }).selectOption('Grid');
  await expect(art).toContainText('·');
});

test('external scrollbar synchronizes in both directions', async ({ page }) => {
  const root = await load(page, 'scrollbar');
  const range = root.getByRole('slider');
  await range.fill('100');
  await expect(root.locator('[data-value]')).toHaveText('100%');
  await root.getByRole('region', { name: 'Scrollable fixture records' }).focus();
  await page.keyboard.press('Home');
  await expect(range).toHaveValue('0');
});

test('tabs own arrow keys and expose exactly one panel', async ({ page }) => {
  const root = await load(page, 'tab-select');
  await root.getByRole('tab', { name: 'Signal' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(root.getByRole('tab', { name: 'Buffer' })).toBeFocused();
  await expect(root.getByRole('tab', { name: 'Buffer' })).toHaveAttribute('aria-selected', 'true');
  await expect(root.getByRole('tabpanel')).toContainText('Four local samples');
});

test('diff shows distinct patch views that stay inside a narrow page', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  const root = await load(page, 'diff');
  await expect(root.getByRole('table')).toBeVisible();
  await root.getByRole('combobox', { name: 'Patch layout' }).selectOption('split');
  await expect(root.getByRole('table')).toBeHidden();
  await expect(root.getByRole('heading', { name: 'Before' })).toBeVisible();
  await expect(root.getByRole('heading', { name: 'After' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('line gutter and numeric sorting do not change the source or row keys', async ({ page }) => {
  let root = await load(page, 'line-number');
  await root.getByRole('checkbox', { name: 'Show gutter' }).uncheck();
  await expect(root.locator('[data-num]').first()).toBeHidden();
  await expect(root.getByText('export', { exact: true })).toBeVisible();
  root = await load(page, 'text-table');
  await root.getByRole('button', { name: 'Latency (ms)' }).click();
  await expect(root.locator('tbody tr').first()).toContainText('Buffer 21');
  await root.getByRole('button', { name: 'Latency (ms)' }).click();
  await expect(root.locator('tbody tr').first()).toContainText('Signal 12');
});

test('embedded terminal parses the local fixture and clears scrollback', async ({ page }) => {
  const root = await load(page, 'embedded-terminal');
  await root.getByRole('button', { name: 'Feed next fixture line' }).click();
  await expect(root.getByText('NOTE', { exact: true })).toHaveClass(/text-terminal-warning/);
  await root.getByRole('button', { name: 'Clear scrollback' }).click();
  await expect(root.getByText('NOTE', { exact: true })).toHaveCount(0);
  await expect(root.getByRole('status')).toHaveText('Scrollback cleared.');
});

test('cell framebuffer redraws and clears actual cells', async ({ page }) => {
  const root = await load(page, 'framebuffer');
  await root.getByRole('button', { name: 'Move right' }).click();
  await expect(root.getByRole('img')).toHaveAttribute('aria-label', /column 7/);
  await root.getByRole('button', { name: 'Clear buffer' }).click();
  await expect(root.getByRole('status')).toHaveText('Cell buffer cleared.');
  await expect(root.locator('rect[fill="var(--tui-accent)"]')).toHaveCount(0);
});

test('embedded clip loads and plays without external media', async ({ page }) => {
  const root = await load(page, 'video');
  const player = root.locator('video');
  await expect.poll(() => player.evaluate((video) => video.readyState)).toBeGreaterThan(0);
  const length = await player.evaluate(async (video) => {
    await video.play();
    return video.duration;
  });
  expect(Math.round(length)).toBe(3);
  await expect.poll(() => player.evaluate((video) => video.currentTime)).toBeGreaterThan(0.1);
  await player.evaluate((video) => video.pause());
});

test('browser draw diagnostic produces a measured value', async ({ page }) => {
  const root = await load(page, 'time-to-first-draw');
  await root.getByRole('button', { name: 'Measure next draw' }).click();
  await expect(root.getByRole('status')).toContainText(/\d+\.\d ms/);
});
