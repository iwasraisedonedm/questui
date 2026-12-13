import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const panel = (page) => page.locator('[data-elements-preview]');
test('local tier control changes actual shown price without buying anything', async ({ page }) => {
  await page.goto('/elements/polar-pricing-card/');
  const p = panel(page);
  await p.getByLabel('Choose a sample tier').selectOption({ label: 'Team' });
  await expect(p.locator('[data-rate]')).toHaveText('$15');
  await expect(p.getByRole('status')).toHaveText('Team selected. No billing or purchase.');
});
test('response action downloads the actual local text', async ({ page }) => {
  await page.goto('/elements/response-actions/');
  const p = panel(page);
  const event = page.waitForEvent('download');
  await p.getByRole('button', { name: 'Download local text' }).click();
  const download = await event;
  expect(download.suggestedFilename()).toBe('fixture-response.txt');
  expect(await readFile(await download.path(), 'utf8')).toBe('Fixture verified. No external data was sent.');
});
test('image grid displays an actual file object without reporting a network upload', async ({ page }) => {
  await page.goto('/elements/uploadthing-image-grid/');
  const p = panel(page);
  const pixel = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO0N390AAAAASUVORK5CYII=',
    'base64',
  );
  await p.getByLabel('Choose local images').setInputFiles({ name: 'sample.png', mimeType: 'image/png', buffer: pixel });
  await expect(p.getByRole('img', { name: 'Preview of sample.png' })).toBeVisible();
  await expect(p.getByRole('status')).toHaveText('1 local image. No upload occurred.');
});
