import { expect, test } from '@playwright/test';
const panel = (page) => page.locator('[data-elements-preview]');
test('temperature preset changes the real native input and the named value', async ({ page }) => {
  await page.goto('/elements/temperature-slider/');
  const p = panel(page);
  await p.getByRole('button', { name: 'Exploratory' }).click();
  await expect(p.getByRole('slider', { name: 'Temperature' })).toHaveValue('1.4');
  await expect(p.locator('[data-status]')).toHaveText('Exploratory setting.');
});
test('contribution grid filters inactive days without removing their data', async ({ page }) => {
  await page.goto('/elements/github-contributions/');
  const p = panel(page);
  await p.getByRole('checkbox', { name: 'Emphasize days with contributions' }).check();
  await expect(p.locator('[data-cell]')).toHaveCount(56);
  await expect(p.locator('[data-cell][data-count="0"]').first()).toHaveAttribute('opacity', '.2');
});
test('local file progress actually reads the file and does not post to a provider', async ({ page }) => {
  await page.goto('/elements/uploadthing-progress/');
  const p = panel(page);
  await p
    .getByLabel('Choose local file')
    .setInputFiles({ name: 'fixture.txt', mimeType: 'text/plain', buffer: Buffer.from('sample data') });
  await expect(p.getByRole('progressbar')).toHaveAttribute('value', '100');
  await expect(p.getByRole('status')).toHaveText('fixture.txt: 11 bytes read locally. No upload was sent.');
});
