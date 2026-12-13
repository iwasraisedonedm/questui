import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const frame = (page, number) => page.locator('[data-variant-frame="reui-attachment-' + number + '"]');
const tinyPng = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j0i0AAAAASUVORK5CYII=',
  'base64',
);
const files = [
  { name: 'test.png', mimeType: 'image/png', buffer: tinyPng },
  { name: 'analysis.csv', mimeType: 'text/csv', buffer: Buffer.from('run,status\n1,ok\n') },
];

test.beforeEach(async ({ page }) => {
  await page.goto('/reference-variants/');
});

test('reply downloads real sample content and sizes remain distinct', async ({ page }) => {
  const result = page.waitForEvent('download');
  await frame(page, 1).getByRole('link', { name: 'retention-cohorts-q3.txt' }).press('Enter');
  const download = await result;
  expect(download.suggestedFilename()).toBe('retention-cohorts-q3.txt');
  expect(await readFile(await download.path(), 'utf8')).toContain('Week,Active accounts');
  await expect(frame(page, 4).locator('.row-full')).toHaveCount(1);
  await expect(frame(page, 4).locator('.row-compact')).toHaveCount(2);
  await expect(frame(page, 4).locator('.row-inline')).toHaveCount(3);
});

test('composer keyboard removal, reattachment and submission preserve the local draft', async ({ page }) => {
  const view = frame(page, 2);
  await view.getByRole('button', { name: 'Remove churn-drivers.csv' }).press('Space');
  await expect(view.getByRole('button', { name: 'Remove pricing-tiers.csv' })).toBeFocused();
  await expect(view.getByText('2 of 6 attached')).toBeVisible();
  await view.getByRole('button', { name: 'Add attachment' }).press('Enter');
  await expect(view.getByText('3 of 6 attached')).toBeVisible();
  const draft = view.getByRole('textbox', { name: 'Message the assistant' });
  await draft.fill('Check the latest cohort.');
  await view.evaluate((node) =>
    node.addEventListener(
      'tui-attachment-submit',
      (event) => {
        node.setAttribute('data-delivered-draft', JSON.stringify(event.detail));
      },
      { once: true },
    ),
  );
  await view.getByRole('button', { name: 'Send draft' }).press('Enter');
  await expect(view).toHaveAttribute(
    'data-delivered-draft',
    JSON.stringify({ message: 'Check the latest cohort.', attachments: ['churn', 'pricing', 'latency'] }),
  );
  await expect(view.getByText('Draft retained.', { exact: false })).toBeVisible();
  await expect(draft).toHaveValue('Check the latest cohort.');
});

test('image strip scrolls locally and native modal restores keyboard focus', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  const view = frame(page, 3);
  const strip = view.getByRole('list', { name: 'Images in this thread' });
  expect(await strip.evaluate((node) => node.scrollWidth > node.clientWidth)).toBe(true);
  const link = view.getByRole('link', { name: 'Preview queue-depth.svg' });
  await link.press('Enter');
  const modal = view.getByRole('dialog', { name: 'queue-depth.svg' });
  await expect(modal.getByRole('button', { name: 'Close' })).toBeFocused();
  const illustration = modal.getByRole('img', { name: 'Queue depth dropping during a staged drain' });
  await expect.poll(() => illustration.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
  await page.keyboard.press('Escape');
  await expect(modal).toBeHidden();
  await expect(link).toBeFocused();
});

test('sample retries requeue locally, cancel requests restore focus, and progress is named', async ({ page }) => {
  const view = frame(page, 5);
  await expect(view.getByRole('progressbar', { name: 'session-replay.mp4 upload progress' })).toHaveAttribute(
    'value',
    '44',
  );
  const failed = view.getByRole('listitem').filter({ hasText: 'account-ledger.xlsx' });
  await failed.getByRole('button', { name: 'Retry account-ledger.xlsx' }).press('Enter');
  await expect(failed.getByText('Queued', { exact: true })).toBeVisible();
  await expect(failed.getByRole('button', { name: 'Remove account-ledger.xlsx' })).toBeFocused();
  await expect(view.getByText('No upload started.', { exact: false })).toBeVisible();
  await view.getByRole('button', { name: 'Cancel session-replay.mp4' }).press('Enter');
  await expect(view.getByRole('button', { name: 'Remove chargeback-export.csv' })).toBeFocused();
  await expect(view.getByText('Cancel requested for session-replay.mp4.')).toBeVisible();
});

test('removing selections updates the native file input read by the host', async ({ page }) => {
  const view = frame(page, 6);
  const input = view.getByLabel('Choose files to attach');
  await input.setInputFiles(files);
  await expect(view.locator('[data-picked] img')).toHaveCount(2);
  await expect.poll(() => view.locator('img[src^="blob:"]').evaluate((img) => img.naturalWidth)).toBe(1);
  await view.getByRole('button', { name: 'Remove test.png' }).press('Enter');
  await expect(view.getByRole('button', { name: 'Remove analysis.csv' })).toBeFocused();
  expect(await input.evaluate((node) => [...node.files].map((file) => file.name))).toEqual(['analysis.csv']);
  await view.getByRole('button', { name: 'Remove analysis.csv' }).press('Space');
  await expect(input).toBeFocused();
  expect(await input.evaluate((node) => node.files.length)).toBe(0);
});

test('form reset clears the file list after the native field resets', async ({ page }) => {
  const view = frame(page, 6);
  await view.locator('tui-reui-attachments').evaluate((node) => {
    const form = document.createElement('form');
    const reset = document.createElement('button');
    reset.type = 'reset';
    reset.textContent = 'Reset files';
    node.replaceWith(form);
    form.append(node, reset);
  });
  const input = view.getByLabel('Choose files to attach');
  await input.setInputFiles(files);
  await view.getByRole('button', { name: 'Remove test.png' }).click();
  const names = await view
    .locator('form')
    .evaluate((form) => new FormData(form).getAll('attachments').map((file) => file.name));
  expect(names).toEqual(['analysis.csv']);
  await view.getByRole('button', { name: 'Reset files' }).click();
  await expect(view.getByRole('list', { name: 'Selected files' })).toBeHidden();
  expect(await input.evaluate((node) => node.files.length)).toBe(0);
});
