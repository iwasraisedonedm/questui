import { expect, test } from '@playwright/test';
test('local success and error cues use actual distinct scheduled frequencies, and mute prevents playback', async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.loggedToneSamples = [];
    class AudioFixture {
      constructor() {
        this.state = 'running';
        this.currentTime = 0;
        this.destination = {};
      }
      createOscillator() {
        return {
          frequency: { setValueAtTime: (hz) => window.loggedToneSamples.push(hz) },
          connect() {},
          addEventListener() {},
          start() {},
          stop() {},
        };
      }
      createGain() {
        return {
          gain: { setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} },
          connect() {},
        };
      }
      close() {
        return Promise.resolve();
      }
    }
    window.AudioContext = AudioFixture;
  });
  await page.goto('/elements/sfx-ui/');
  const p = page.locator('[data-elements-preview]');
  await p.getByRole('button', { name: 'Play success tone' }).click();
  await expect(p.getByRole('status')).toHaveText('Playing the three-note local success tone.');
  await p.getByRole('button', { name: 'Play error tone' }).click();
  await expect(p.getByRole('status')).toHaveText('Playing the two-note local error tone.');
  await p.getByRole('checkbox', { name: 'Mute this example' }).check();
  await p.getByRole('button', { name: 'Play click' }).click();
  await expect(p.getByRole('status')).toHaveText('Sound preview muted.');
  expect(await page.evaluate(() => window.loggedToneSamples)).toEqual([440, 554, 659, 340, 190]);
});
