import { expect, test } from '@playwright/test';

test('Git client preserves the staged set and focused file across the 60-cell breakpoint', async ({ page }) => {
  await page.goto('/rockaway/git-client/');
  await page.setViewportSize({ width: 1080, height: 900 });
  const workbench = page.locator('rockaway-git');
  const files = workbench.getByRole('region', { name: 'Changed files' });
  const diff = workbench.getByRole('region', { name: 'Current diff' });
  const stage = diff.getByRole('button', { name: 'Stage file', exact: true });
  await files.getByRole('button', { name: /relay\.ts/ }).focus();
  await page.keyboard.press('Alt+s');
  await expect(diff.getByRole('button', { name: 'Unstage file' })).toBeVisible();
  await expect(workbench.locator('[data-stage-count]')).toHaveText('2 staged');
  const width = (ch) =>
    workbench.evaluate((el, columns) => {
      el.style.boxSizing = 'content-box';
      el.style.width = columns + 'ch';
    }, ch);
  await width(59);
  await expect(workbench.getByRole('button', { name: 'Diff', exact: true })).toBeVisible();
  await workbench.getByRole('button', { name: 'Diff', exact: true }).click();
  await expect(diff).toContainText('sampleWindow = 12');
  await diff.getByRole('button', { name: 'Discard…' }).click();
  await expect(workbench.getByRole('dialog').getByRole('button', { name: 'Cancel' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(diff.getByRole('button', { name: 'Discard…' })).toBeFocused();
  await width(60);
  await expect(workbench.locator('[data-git-tabs]')).toBeHidden();
  await width(61);
  await expect(workbench.locator('[data-stage-count]')).toHaveText('2 staged');
  await expect(stage).toBeHidden();
  const message = workbench.getByLabel('Commit message');
  await message.fill('Verify receiver');
  await workbench.getByRole('button', { name: 'Commit staged' }).click();
  await expect(workbench.getByRole('status')).toContainText('Committed 2 sample file');
  await expect(workbench.locator('[data-git-history]')).toContainText('Verify receiver (2)');
  await expect(files.getByRole('button', { name: /README/ })).toBeVisible();
});

test('key sequences stay in their specimen, nested scope and modal', async ({ page }) => {
  await page.goto('/rockaway/keymap/');
  const box = page.locator('[data-rk-keymap]');
  await box.getByRole('button', { name: 'Overview', exact: true }).focus();
  await page.keyboard.press('g');
  await page.keyboard.press('h');
  await expect(box.getByRole('status')).toHaveText('Overview opened.');
  const field = box.getByRole('textbox');
  await field.pressSequentially('gh');
  await expect(field).toHaveValue('gh');
  await expect(box.getByRole('status')).toHaveText('Overview opened.');
  await box.getByRole('button', { name: 'Nested overview' }).focus();
  await page.keyboard.press('g');
  await page.keyboard.press('h');
  await expect(box.getByRole('status')).toHaveText('Nested overview opened.');
  await box.getByRole('button', { name: 'Open modal scope' }).click();
  await page.keyboard.press('g');
  await page.keyboard.press('h');
  await expect(box.getByRole('dialog').getByRole('status')).toHaveText('Modal command accepted.');
  await page.keyboard.press('Escape');
  await expect(box.getByRole('status')).toHaveText('Nested overview opened.');
});

test('the monitor filters deliberately while tick changes do not reorder rows', async ({ page }) => {
  await page.goto('/rockaway/top/');
  const demo = page.locator('rockaway-monitor');
  const rows = demo.locator('tbody tr');
  const order = () => rows.evaluateAll((items) => items.map((item) => item.dataset.monitorRow));
  const first = await order();
  await expect(demo.locator('[data-monitor-tick]')).not.toHaveText('Sample 0');
  expect(await order()).toEqual(first);
  await demo.getByRole('button', { name: 'Pause samples' }).click();
  await expect(demo.getByRole('status')).toHaveText('Sampling paused.');
  await demo.getByLabel('Filter processes').fill('checksum');
  await expect(demo.getByRole('status')).toHaveText('1 matching processes.');
  await demo.getByRole('button', { name: 'checksum', exact: true }).click();
  await demo.getByRole('button', { name: 'Stop selected…' }).click();
  await demo.getByRole('button', { name: 'Stop sample process' }).click();
  await expect(rows).toHaveCount(4);
});

test('settings preview changes are a draft until saved and clearing is gated', async ({ page }) => {
  await page.goto('/rockaway/settings/');
  const panel = page.locator('rockaway-settings');
  const view = panel.getByRole('region', { name: 'Appearance preview' });
  await panel.getByLabel('Mode').selectOption('light');
  await expect(view).toHaveAttribute('data-tui-theme', 'tokyo-night-light');
  await expect(page.locator('html')).not.toHaveAttribute('data-tui-theme', 'tokyo-night-light');
  await panel.getByRole('button', { name: 'Reset draft' }).click();
  await expect(view).toHaveAttribute('data-tui-theme', 'tokyo-night-night');
  await panel.getByLabel('Workspace name').fill('relay-lab');
  await panel.getByRole('button', { name: 'Save settings' }).click();
  await expect(panel.getByRole('status')).toHaveText('Saved locally.');
  await panel.getByRole('button', { name: 'Clear workspace…' }).click();
  const modal = panel.getByRole('dialog');
  const clear = modal.getByRole('button', { name: 'Clear local workspace' });
  await expect(clear).toBeDisabled();
  await modal.getByRole('textbox').fill('wrong');
  await expect(clear).toBeDisabled();
  await modal.getByRole('textbox').fill('relay-lab');
  await clear.click();
  await expect(panel.getByRole('status')).toHaveText('Local workspace cleared.');
});
