import { expect, test } from '@playwright/test';
const path = process.env.REUI_EDITOR_TEST_URL ?? '/reference-variants/';
const f = (page, family, i) => page.locator('[data-variant-frame="reui-' + family + '-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('cascader branches expose native levels and stable submission values', async ({ page }) => {
  const area = f(page, 'cascader', 12);
  for (const [index, value] of ['Delivery', 'Reference', 'Registry'].entries())
    await area.getByRole('combobox', { name: 'Workspace path, level ' + (index + 1) }).selectOption(value);
  await area.getByRole('button', { name: 'Apply sample path' }).press('Enter');
  await expect(area.locator('[data-cascade-output]')).toHaveText('Sample value: delivery.registry');
});
test('cascader search, async loading, chips, and cap keep local state', async ({ page }) => {
  const search = f(page, 'cascader', 3);
  await search.getByRole('searchbox').fill('registry');
  await expect(search.getByRole('button', { name: 'Registry' })).toBeVisible();
  await expect(search.getByRole('button', { name: 'Review' })).toBeHidden();
  const loaded = f(page, 'cascader', 15);
  await loaded.getByRole('button', { name: 'Load sample paths' }).press('Enter');
  await expect(loaded.locator('[data-cascade-output]')).toHaveText('Nine sample paths loaded.');
  const cap = f(page, 'cascader', 2);
  for (const name of ['Lee Tang', 'Morgan Kim', 'River Shaw']) await cap.getByRole('checkbox', { name }).check();
  await expect(cap.getByRole('checkbox', { name: 'Language' })).toBeDisabled();
  await cap.getByRole('button', { name: 'Remove Morgan Kim' }).press('Enter');
  await expect(cap.getByRole('checkbox', { name: 'Language' })).toBeEnabled();
});
test('windowed list renders only a slice and reaches option 180 by keyboard', async ({ page }) => {
  const area = f(page, 'cascader', 16),
    list = area.getByRole('listbox');
  await expect(list.getByRole('option')).toHaveCount(10);
  await list.press('End');
  await list.press('Enter');
  await expect(area.locator('[data-cascade-output]')).toHaveText('Sample value: project-180');
  await expect(list.getByRole('option', { name: /180/ })).toHaveAttribute('aria-selected', 'true');
});
test('color inputs convert real values, and contrast ratios distinguish black and white', async ({ page }) => {
  const formats = f(page, 'color-picker', 7);
  await formats.getByRole('textbox', { name: 'Hex color' }).fill('#ff0000');
  await expect(formats.locator('[data-color-format=rgb]')).toHaveText('rgb(255 0 0)');
  await expect(formats.locator('[data-color-format=oklch]')).toContainText('oklch(62.8%');
  const contrast = f(page, 'color-picker', 13);
  await contrast.getByRole('textbox', { name: 'Hex color' }).fill('#000000');
  await expect(contrast.getByRole('status')).toContainText('21.00:1');
  await contrast.getByRole('textbox', { name: 'Hex color' }).fill('#ffffff');
  await expect(contrast.getByRole('status')).toContainText('1.00:1');
});
test('opacity, preset history, and hex validation are independent examples', async ({ page }) => {
  const alpha = f(page, 'color-picker', 4);
  await alpha.getByRole('slider', { name: /Opacity/ }).press('ArrowDown');
  await expect(alpha.locator('[data-alpha-readout]')).toHaveText('71%');
  const recent = f(page, 'color-picker', 9);
  await recent.getByRole('button', { name: 'Soft green' }).press('Enter');
  await recent.getByRole('button', { name: 'Remember sample color' }).press('Enter');
  await expect(recent.getByRole('list', { name: 'Recent sample colors' })).toContainText('#45b696');
  const validate = f(page, 'color-picker', 15);
  const hex = validate.getByRole('textbox', { name: 'Hex color' });
  await hex.fill('bad');
  await validate.getByRole('button', { name: 'Check sample color' }).press('Enter');
  expect(await hex.evaluate((input) => input.validity.valid)).toBe(false);
});
async function draw(page, area) {
  const pad = area.locator('[data-signature-drawing]');
  await pad.scrollIntoViewIfNeeded();
  const box = await pad.boundingBox();
  await page.mouse.move(box.x + 30, box.y + 24);
  await page.mouse.down();
  await page.mouse.move(box.x + 100, box.y + 60, { steps: 5 });
  await page.mouse.up();
}
test('signature undo/redo, drawing teardown, and keyboard sample are local', async ({ page }) => {
  const history = f(page, 'signature-pad', 2);
  await draw(page, history);
  await expect(history.locator('polyline')).toHaveCount(1);
  await history.getByRole('button', { name: 'Undo' }).press('Enter');
  await expect(history.locator('polyline')).toHaveCount(0);
  await history.getByRole('button', { name: 'Redo' }).press('Enter');
  await expect(history.locator('polyline')).toHaveCount(1);
  const typed = f(page, 'signature-pad', 6);
  const name = typed.getByRole('textbox', { name: 'Type a sample name' });
  await name.fill('Fictional Sample');
  await typed.getByRole('button', { name: 'Confirm sample mark' }).press('Enter');
  await expect(typed.getByRole('status')).toHaveText('Sample confirmed locally. No agreement was signed.');
  await expect(name).toHaveValue('');
});
test('signature exports a safe local fixture and file preview does not upload', async ({ page }) => {
  const area = f(page, 'signature-pad', 5);
  await draw(page, area);
  const download = page.waitForEvent('download');
  await area.getByRole('button', { name: 'Download JSON' }).click();
  expect((await download).suggestedFilename()).toBe('sample-mark.json');
  const upload = f(page, 'signature-pad', 12);
  await upload.locator('input[type=file]').setInputFiles({
    name: 'sample.png',
    mimeType: 'image/png',
    buffer: Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVQImWNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==',
      'base64',
    ),
  });
  await expect(upload.getByRole('status')).toHaveText('Sample image loaded locally.');
});
