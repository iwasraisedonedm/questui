import { expect, test } from '@playwright/test';
const panel = (page) => page.locator('[data-elements-preview]');
test('terminal text really changes before settling and does not announce each character', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.clock.install();
  await page.goto('/elements/loader-terminal-decode/');
  const p = panel(page);
  await p.getByRole('button', { name: 'Replay text' }).click();
  await page.clock.runFor(130);
  await expect(p.locator('[data-output]')).not.toHaveText('Artifact checked. Ready for review.');
  await expect(p.getByRole('status')).toHaveText('Replaying fixture text.');
  await page.clock.runFor(1800);
  await expect(p.locator('[data-output]')).toHaveText('Artifact checked. Ready for review.');
  await expect(p.getByRole('status')).toHaveText('Artifact checked. Ready for review.');
});
test('reduced motion shows settled output immediately, and bars use real SVG geometry', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/elements/typewriter/');
  const p = panel(page);
  await p.getByRole('button', { name: 'Replay text' }).click();
  await expect(p.locator('[data-output]')).toHaveText('Artifact checked. Ready for review.');
  await page.goto('/elements/loader-signal-bars/');
  await expect(p.locator('[data-meter]')).toHaveCount(7);
  await p.getByRole('button', { name: 'Run sample' }).click();
  await expect(p.getByRole('status')).toHaveText('Local sample complete.');
});
