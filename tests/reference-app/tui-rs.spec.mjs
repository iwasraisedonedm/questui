import { expect, test } from '@playwright/test';
const open = async (page, slug) => {
  await page.goto('/tui-rs/' + slug + '/');
  return page.locator('[data-tui-rs-preview]');
};

test('the dashboard keyboard tabs expose graphs, fleet map, and color grid', async ({ page }) => {
  const root = await open(page, 'classic-dashboard');
  const graphs = root.getByRole('tab', { name: 'Graphs' });
  await expect(graphs).toHaveAttribute('aria-selected', 'true');
  await expect(root.getByRole('heading', { name: 'Logs', exact: true })).toBeVisible();
  await graphs.focus();
  await graphs.press('ArrowRight');
  const servers = root.getByRole('tab', { name: 'Servers' });
  await expect(servers).toBeFocused();
  await expect(root.getByRole('table', { name: 'Fleet inventory' })).toBeVisible();
  await expect(root.getByText('East / East Asia', { exact: true })).toBeVisible();
  await servers.press('End');
  await expect(root.getByRole('tab', { name: 'Colors' })).toBeFocused();
  await expect(root.getByRole('tabpanel').getByText('Warning', { exact: true })).toBeVisible();
});

test('the popup returns focus after Escape and after explicit dismissal', async ({ page }) => {
  const root = await open(page, 'popup'),
    trigger = root.getByRole('button', { name: 'Open popup' });
  await trigger.click();
  const modal = root.getByRole('dialog', { name: 'Snapshot details' });
  await expect(modal).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await trigger.click();
  await modal.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(trigger).toBeFocused();
});

test('the composer keeps a local history and Escape only clears an active draft', async ({ page }) => {
  const root = await open(page, 'user-input'),
    draft = root.getByLabel('New message');
  await draft.fill('Local note');
  await draft.press('Enter');
  await expect(root.locator('[data-history] li').last()).toHaveText('Local note');
  await expect(draft).toHaveValue('');
  await draft.fill('Unsent');
  await draft.press('Escape');
  await expect(draft).toHaveValue('');
  await expect(root.locator('[data-history] li')).toHaveCount(2);
  await expect(root.getByRole('status')).toHaveText('Draft cleared.');
});

test('fixture recovery leaves the runbook working and retries without reload', async ({ page }) => {
  const root = await open(page, 'panic-recovery'),
    run = root.getByRole('button', { name: 'Run broken fixture' });
  await run.click();
  await expect(root.getByRole('status')).toContainText('Read failed');
  await root.getByText('Read the runbook', { exact: true }).click();
  await expect(root.getByText(/Open this note/)).toBeVisible();
  await root.getByRole('button', { name: 'Retry with valid fixture' }).click();
  await expect(root.getByRole('status')).toHaveText('Recovered: 14 records loaded.');
  await expect(run).toBeFocused();
  await expect(root.getByText(/Open this note/)).toBeVisible();
});

test.describe('without scripting', () => {
  test.use({ javaScriptEnabled: false });
  test('layout uses local native radio state and stacks at 320px', async ({ page }) => {
    await page.setViewportSize({ width: 1240, height: 900 });
    const root = await open(page, 'responsive-layout');
    const middle = root.locator('.layout-middle');
    await root.getByRole('radio', { name: 'Split middle' }).check();
    const tracks = () => middle.evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
    expect(await tracks()).toBe(2);
    await page.setViewportSize({ width: 320, height: 900 });
    expect(await tracks()).toBe(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  });
  test('dashboard still exposes all content before tabs mount', async ({ page }) => {
    const root = await open(page, 'classic-dashboard');
    await expect(root.getByRole('heading', { name: 'Logs' })).toBeVisible();
    await expect(root.getByRole('table', { name: 'Fleet inventory' })).toBeVisible();
  });
});
