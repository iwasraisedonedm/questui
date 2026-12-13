import { test, expect } from '@playwright/test';
const render = async (page, id) => {
  await page.goto('/reference-patterns/#' + id);
  return page.locator('#' + id + ' [data-pattern-frame]');
};
test('the file specimen reads real file metadata without uploading', async ({ page }) => {
  const root = await render(page, 'uiable-input-file');
  await root
    .getByLabel('Choose a local text fixture')
    .setInputFiles({ name: 'fixture.txt', mimeType: 'text/plain', buffer: Buffer.from('abc') });
  await expect(root.getByRole('status')).toHaveText('fixture.txt · 3 bytes selected locally.');
});
test('typing the fixture phrase never replaces native constraint validation', async ({ page }) => {
  const root = await render(page, 'uiable-input-validation');
  const field = root.getByLabel('Example access phrase');
  await field.pressSequentially('abc');
  expect(await field.evaluate((node) => node.validity.tooShort)).toBe(true);
  await field.pressSequentially('1234567');
  expect(await field.evaluate((node) => node.validity.valid)).toBe(true);
});
test('search reads the actual form value rather than a canned result', async ({ page }) => {
  const root = await render(page, 'uiable-input-button-group');
  await root.getByRole('searchbox', { name: 'Search fixture cases' }).fill('grid locality');
  await root.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(root.getByRole('status')).toHaveText('Local preview: grid locality.');
});
