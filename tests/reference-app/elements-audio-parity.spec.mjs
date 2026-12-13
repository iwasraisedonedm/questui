import { expect, test } from '@playwright/test';

test('audio waits for a user gesture and plays a distinct synthesized cue', async ({ page }) => {
  await page.goto('/elements/sfx-boom/');
  const root = page.locator('[data-elements-preview]');
  await expect(root.getByRole('status')).toHaveText('Ready: Boom.');
  await expect(root.getByRole('button', { name: 'Stop' })).toBeDisabled();
  const wave = root.locator('[data-wave]');
  await expect(wave).not.toHaveAttribute('d', 'M5 32H315');
  await root.getByRole('button', { name: 'Play sound' }).click();
  await expect(root.getByRole('status')).toHaveText('Playing: Boom.');
  await root.getByRole('button', { name: 'Stop' }).click();
  await expect(root.getByRole('status')).toHaveText('Playback stopped.');
});

test('pack selection changes actual waveform without autoplay', async ({ page }) => {
  await page.goto('/elements/sfx-transitions/');
  const root = page.locator('[data-elements-preview]');
  const wave = root.locator('[data-wave]');
  const previous = await wave.getAttribute('d');
  await root.getByRole('combobox', { name: 'Sound' }).selectOption('reverse-whoosh');
  await expect(root.getByRole('status')).toHaveText('Ready: Reverse whoosh.');
  await expect(wave).not.toHaveAttribute('d', previous);
  await expect(root.getByRole('button', { name: 'Stop' })).toBeDisabled();
});
