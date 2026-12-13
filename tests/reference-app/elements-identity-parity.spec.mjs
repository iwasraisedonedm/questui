import { expect, test } from '@playwright/test';
const preview = (page) => page.locator('[data-elements-preview]');
test('sample signup validates strength and focus, then completes only the demo', async ({ page }) => {
  await page.goto('/elements/clerk-sign-up/');
  const w = preview(page);
  await w.getByRole('button', { name: 'Continue' }).click();
  const password = w.getByLabel('Sample password', { exact: true });
  await expect(password).toBeFocused();
  await password.fill('samplepass24');
  await expect(w.locator('meter')).toHaveJSProperty('value', 3);
  await w.getByRole('button', { name: 'Create sample account' }).click();
  const pin = w.getByRole('textbox', { name: 'Six-digit sample code' });
  await expect(pin).toBeFocused();
  await pin.fill('482619');
  await w.getByRole('button', { name: 'Verify sample code' }).click();
  await expect(w.getByRole('status')).toHaveText('Sample verification passed. No real account was created.');
});
test('OAuth icon-only retains name and waitlist rejects a real domain', async ({ page }) => {
  await page.goto('/elements/clerk-oauth-buttons/');
  const w = preview(page);
  await w.getByRole('combobox', { name: 'Treatment' }).selectOption('Icon only');
  await w.getByRole('button', { name: 'Continue with GitHub' }).click();
  await expect(w.getByRole('status')).toContainText('No OAuth request was sent.');
  await page.goto('/elements/clerk-waitlist/');
  await w.getByRole('textbox', { name: 'Sample email' }).fill('sample@example.com');
  await w.getByRole('button', { name: 'Join sample queue' }).click();
  await expect(w.getByRole('status')).toContainText('@example.invalid');
  await w.getByRole('textbox', { name: 'Sample email' }).fill('sample@example.invalid');
  await w.getByRole('button', { name: 'Join sample queue' }).click();
  await expect(w.getByRole('status')).toContainText('position 4');
});
test('local avatar styles change real pixels without uploading', async ({ page }) => {
  await page.goto('/elements/use-ai-avatar/');
  const w = preview(page),
    canvas = w.getByRole('img', { name: 'Locally styled avatar' });
  const before = await canvas.evaluate((e) => e.toDataURL());
  await w.getByRole('combobox', { name: 'Avatar style' }).selectOption('sketch');
  await w.getByRole('button', { name: 'Render local style' }).click();
  expect(await canvas.evaluate((e) => e.toDataURL())).not.toBe(before);
  await expect(w.getByRole('status')).toContainText('No image uploaded.');
});
test('request fixture validates input and never uses submitted headers to contact a host', async ({ page }) => {
  await page.goto('/elements/webhook-tester/');
  const w = preview(page);
  await w.getByRole('combobox', { name: 'Method' }).selectOption('POST');
  await w.getByRole('button', { name: 'Run fixture' }).click();
  const out = JSON.parse(await w.locator('[data-result]').textContent());
  expect(out.request.body).toEqual({ event: 'sample.ready' });
  await expect(w.getByRole('status')).toContainText('No network request');
  await w.getByRole('textbox', { name: 'Headers JSON' }).fill('{"authorization":"not-accepted"}');
  await w.getByRole('button', { name: 'Run fixture' }).click();
  await expect(w.getByRole('status')).toContainText('Only Accept');
  await expect(w.locator('[data-result]')).toHaveText('No request sent.');
});
