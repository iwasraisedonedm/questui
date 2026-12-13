import { expect, test } from '@playwright/test';

async function study(page, slug) {
  await page.goto('/bubble-tea/' + slug + '/');
  return page.locator('[data-bubble-tea-preview]');
}

test('queue supports cancellation, restart and all five completed rows', async ({ page }) => {
  const root = await study(page, 'package-manager');
  const begin = root.getByRole('button', { name: 'Install fixtures' });
  await begin.click();
  await expect(root.getByText('Installing', { exact: true })).toHaveCount(1);
  await root.getByRole('button', { name: 'Cancel' }).click();
  await expect(root.getByRole('status')).toHaveText('Cancelled.');
  await expect(root.getByText('Cancelled', { exact: true })).toHaveCount(1);
  await begin.click();
  await expect(root.getByRole('status')).toHaveText('All five fixtures installed.');
  await expect(root.getByText('Installed', { exact: true })).toHaveCount(5);
  await expect(root.getByRole('progressbar')).toHaveAttribute('value', '100');
});

test('only the final debounced query gets rendered', async ({ page }) => {
  const root = await study(page, 'debounce');
  const search = root.getByRole('searchbox');
  await search.fill('edit');
  await search.fill('relay');
  await expect(root.getByRole('status')).toHaveText('event relay');
  await expect(root.getByText('editor', { exact: true })).toHaveCount(0);
});

test('fixture HTTP error recovers on retry without network calls', async ({ page }) => {
  const root = await study(page, 'http');
  const responses = [];
  page.on('request', (req) => responses.push(req.url()));
  await root.getByRole('combobox').selectOption({ label: 'Error · 503' });
  await root.getByRole('button', { name: 'Check fixture' }).click();
  await expect(root.getByText('503 Service Unavailable · sample response')).toBeVisible();
  await root.getByRole('combobox').selectOption({ label: 'Success · 200' });
  await root.getByRole('button', { name: 'Check fixture' }).click();
  await expect(root.getByText('200 OK · sample response')).toBeVisible();
  expect(responses).toEqual([]);
});

test('composed timer stays running through adding and removing a spinner', async ({ page }) => {
  const root = await study(page, 'composable-views');
  const original = root.locator('[data-kind="Timer"]').first();
  const before = (await original.textContent()) ?? '';
  await root.getByRole('combobox').selectOption('Spinner');
  await root.getByRole('button', { name: 'Add view' }).click();
  await expect(root.getByText('Spinner 3', { exact: true })).toBeVisible();
  const remove = root.getByRole('button', { name: 'Remove Spinner 3' });
  await remove.click();
  await expect(root.getByRole('button', { name: 'Add view' })).toBeFocused();
  await expect.poll(() => original.textContent()).not.toBe(before);
  await expect(root.getByText('Timer 1', { exact: true })).toBeVisible();
});

test('editor Escape returns to the opener without replacing the saved draft', async ({ page }) => {
  const root = await study(page, 'exec');
  const launch = root.getByRole('button', { name: 'Open local editor' });
  const dialog = root.getByRole('dialog', { name: 'Local text editor' });
  const textarea = dialog.getByRole('textbox');
  await launch.click();
  await expect(textarea).toBeFocused();
  await textarea.fill('Verified local draft.');
  await dialog.getByRole('button', { name: 'Save and return' }).click();
  await expect(launch).toBeFocused();
  await launch.click();
  await expect(textarea).toHaveValue('Verified local draft.');
  await textarea.fill('Do not save');
  await page.keyboard.press('Escape');
  await expect(launch).toBeFocused();
  await expect(root.getByText('Verified local draft.', { exact: true })).toBeVisible();
});

test('keyboard selects tabs and exposes exactly one corresponding panel', async ({ page }) => {
  const root = await study(page, 'tabs');
  await root.getByRole('tab', { name: 'Signal' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(root.getByRole('tab', { name: 'Buffer' })).toBeFocused();
  await expect(root.getByRole('tab', { name: 'Buffer' })).toHaveAttribute('aria-selected', 'true');
  await expect(root.getByRole('tabpanel')).toHaveCount(1);
  await expect(root.getByRole('tabpanel')).toContainText('Three frames');
});

test('snapshot survives a simulated restart without storage', async ({ page }) => {
  const root = await study(page, 'program-resume');
  await root.getByRole('button', { name: 'Increase' }).click();
  await root.getByRole('button', { name: 'Save snapshot' }).click();
  await root.getByRole('button', { name: 'Increase' }).click();
  await root.getByRole('button', { name: 'Simulate restart' }).click();
  await expect(root.locator('[data-counter]')).toHaveText('1');
  await expect(root.getByRole('status')).toHaveText('Restarted from snapshot 1.');
});

test('reduced motion steps a frame instead of running a continuous animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const root = await study(page, 'doom-fire');
  const run = root.getByRole('button', { name: 'Play frames' });
  await run.click();
  await expect(run).toHaveAttribute('aria-pressed', 'false');
  await expect(root.getByRole('status')).toHaveText('Frame 2 · manual step for reduced motion.');
});

test('native ISBN checksum validation distinguishes invalid and valid inputs', async ({ page }) => {
  const root = await study(page, 'isbn-form');
  await root.getByLabel('Book title').fill('Local guide');
  const isbn = root.getByRole('textbox', { name: 'ISBN', exact: true });
  await isbn.fill('978-0-306-40615-0');
  await root.getByRole('button', { name: 'Confirm' }).click();
  await expect(isbn).toBeFocused();
  await expect(root.getByRole('status')).toContainText('checksum');
  await isbn.fill('978-0-306-40615-7');
  await root.getByRole('button', { name: 'Confirm' }).click();
  await expect(root.getByRole('status')).toHaveText('ISBN validated for Local guide.');
});

test('split editors retain independent drafts across pane changes and narrow reflow', async ({ page }) => {
  const root = await study(page, 'split-editors');
  await root.getByRole('textbox', { name: 'Draft editor' }).fill('First draft');
  await root.getByRole('textbox', { name: 'Review editor' }).fill('Review notes');
  await root.getByRole('button', { name: 'Add editor' }).click();
  const extra = root.getByRole('textbox', { name: 'Extra editor 1' });
  await expect(extra).toBeFocused();
  await extra.fill('Third draft');
  await page.setViewportSize({ width: 320, height: 780 });
  await root.getByRole('button', { name: 'Next editor' }).click();
  await expect(root.getByRole('textbox', { name: 'Draft editor' })).toBeFocused();
  await expect(extra).toHaveValue('Third draft');
  await root.getByRole('button', { name: 'Remove extra editor' }).click();
  await expect(extra).toHaveCount(0);
  await expect(root.getByRole('textbox', { name: 'Review editor' })).toHaveValue('Review notes');
  await expect(root.getByRole('textbox', { name: 'Draft editor' })).toHaveValue('First draft');
});

test('image viewport moves, changes view, and loads local files without uploading', async ({ page }) => {
  const root = await study(page, 'image');
  const stage = root.getByRole('region', { name: 'Image viewport' });
  const status = root.getByRole('status');
  await stage.focus();
  await page.keyboard.press('ArrowRight');
  await expect(status).toHaveText('Ready · position 1, 0');
  await page.keyboard.press('Space');
  await expect(root.getByRole('button', { name: 'Show image' })).toHaveAttribute('aria-pressed', 'false');
  await page.keyboard.press('a');
  await expect(root.getByRole('button', { name: 'Expanded view' })).toHaveAttribute('aria-pressed', 'true');
  const file = root.getByLabel('Open a local image');
  const outbound = [];
  page.on('request', (request) => {
    if (/^https?:/.test(request.url())) outbound.push(request.url());
  });
  await file.setInputFiles({
    name: 'fixture.gif',
    mimeType: 'image/gif',
    buffer: Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64'),
  });
  await expect(status).toContainText('Local image loaded');
  await expect(root.getByRole('img', { name: 'Selected local image' })).toBeVisible();
  await file.setInputFiles({ name: 'bad.png', mimeType: 'image/png', buffer: Buffer.from('invalid') });
  await expect(status).toContainText('Could not open that image');
  await expect(root.getByRole('img', { name: 'Selected local image' })).toBeVisible();
  expect(outbound).toEqual([]);
  await root.getByRole('button', { name: 'Pause controls' }).click();
  await stage.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(status).toHaveText('Movement paused · position 1, 0');
  await root.getByRole('button', { name: 'Pause controls' }).click();
  await root.getByText('Edit caption', { exact: true }).click();
  await root.getByRole('textbox', { name: 'Caption' }).fill('Local fixture');
  await expect(root.locator('figcaption')).toHaveText('Local fixture');
  await root.getByRole('button', { name: 'Reset image' }).click();
  await expect(root.getByRole('img', { name: /original striped planet/ })).toBeVisible();
  await expect(status).toHaveText('Fixture restored · position 0, 0');
});

test('tutorial checklist keeps independent selections under keyboard navigation', async ({ page }) => {
  const root = await study(page, 'tutorial-checklist');
  const carrots = root.getByRole('checkbox', { name: 'Buy carrots' });
  const celery = root.getByRole('checkbox', { name: 'Buy celery' });
  const kohlrabi = root.getByRole('checkbox', { name: 'Buy kohlrabi' });
  await carrots.focus();
  await page.keyboard.press('ArrowDown');
  await expect(celery).toBeFocused();
  await page.keyboard.press('Space');
  await expect(carrots).toBeChecked();
  await expect(celery).toBeChecked();
  await page.keyboard.press('j');
  await expect(kohlrabi).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(root.getByRole('status')).toHaveText('3 of 3 selected');
  await root.getByRole('button', { name: 'Clear selection' }).click();
  await expect(carrots).not.toBeChecked();
  await expect(root.getByRole('status')).toHaveText('0 of 3 selected');
});
