import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/reference-patterns/#' + id);
  return page.locator('#' + id + ' [data-pattern-frame]');
};
test('follow and secondary digest actions have different explicit results', async ({ page }) => {
  const root = await render(page, 'uiable-button-group-dropdown');
  await root.getByRole('button', { name: 'Follow', exact: true }).click();
  await expect(root.getByRole('status')).toHaveText('Local thread followed.');
  await root.locator('summary').click();
  await root.getByRole('button', { name: 'Queue digest' }).click();
  await expect(root.getByRole('status')).toHaveText('Local digest queued.');
});
test('alternate draft deactivates text and uses actual chosen file metadata', async ({ page }) => {
  const root = await render(page, 'uiable-button-group-input-group');
  await root.getByRole('textbox', { name: 'Draft text' }).fill('not passed in alternate mode');
  await root.getByRole('button', { name: 'Switch to audio file' }).click();
  await expect(root.locator('[name=draft]')).toBeDisabled();
  await root
    .getByLabel('Audio file')
    .setInputFiles({ name: 'fixture.wav', mimeType: 'audio/wav', buffer: Buffer.from('fixture') });
  await root.getByRole('button', { name: 'Preview local draft' }).click();
  await expect(root.getByRole('status')).toHaveText('Local draft: no text; attached fixture.wav. Nothing uploaded.');
});
test('formatting checkboxes change the actual preview styling', async ({ page }) => {
  const root = await render(page, 'uiable-button-group-toolbar');
  await root.getByRole('checkbox', { name: 'Bold' }).check();
  await expect(root.locator('[data-doc]')).toHaveCSS('font-weight', '700');
  await root.getByRole('checkbox', { name: 'Italic' }).check();
  await expect(root.locator('[data-doc]')).toHaveCSS('font-style', 'italic');
  await root.getByRole('button', { name: 'Apply typography' }).click();
  await expect(root.getByRole('status')).toHaveText('Local typography settings applied.');
});
