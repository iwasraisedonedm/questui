import { test, expect } from '@playwright/test';

test('voice mode uses a file field, preserves text when toggled and resets natively', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/reference-patterns/#uiable-button-group-input-group');
  const row = page.locator('[data-pattern-frame="uiable-button-group-input-group"]');
  const text = row.locator('input[name="message"]'),
    voice = row.getByRole('button', { name: 'Voice mode' }),
    audio = row.getByLabel('Audio recording');
  await text.fill('Keep the message');
  await voice.press('Enter');
  await expect(voice).toHaveAttribute('aria-pressed', 'true');
  await expect(text).toBeDisabled();
  await audio.setInputFiles({ name: 'voice.wav', mimeType: 'audio/wav', buffer: Buffer.from('RIFF....WAVE') });
  await expect(row.locator('[data-draft-files]')).toContainText('voice.wav');
  const downloaded = page.waitForEvent('download');
  await row.getByRole('button', { name: 'Download draft' }).click();
  expect((await downloaded).suggestedFilename()).toBe('voice.wav');
  await voice.press('Enter');
  await expect(voice).toHaveAttribute('aria-pressed', 'false');
  await expect(text).toHaveValue('Keep the message');
  await expect(audio).toBeDisabled();
  await row.getByRole('button', { name: 'Clear draft' }).click();
  await expect(text).toHaveValue('');
  await expect(row.locator('[data-draft-files]')).toHaveText('Nothing is sent from this preview.');
});

test('nested attachment disclosure chooses a real local file without changing the message', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/reference-patterns/#uiable-button-group-nested');
  const row = page.locator('[data-pattern-frame="uiable-button-group-nested"]');
  const text = row.locator('input[name="message"]');
  await expect(row.locator('[data-input-secondary]')).toHaveCount(0);
  await text.fill('Handoff note');
  await row.locator('summary').press('Enter');
  const input = row.getByLabel('Choose an attachment');
  await expect(input).toBeVisible();
  await input.setInputFiles({ name: 'handoff.txt', mimeType: 'text/plain', buffer: Buffer.from('test attachment') });
  await expect(row.locator('[data-draft-files]')).toContainText('handoff.txt');
  await expect(text).toHaveValue('Handoff note');
  expect(await row.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual((await row.boundingBox()).width + 1);
});
