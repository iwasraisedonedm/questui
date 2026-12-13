import { expect, test } from '@playwright/test';
const preview = (page) => page.locator('[data-elements-preview]');
test('host guards block protected branch and credential example without side effects', async ({ page }) => {
  await page.goto('/elements/hook-guard-branch/');
  const root = preview(page);
  await root.getByRole('button', { name: 'Evaluate sample' }).click();
  await expect(root.getByRole('status')).toHaveText('Blocked: main.');
  await root.getByRole('textbox', { name: 'Branch' }).fill('refs/heads/feature/layout');
  await root.getByRole('button', { name: 'Evaluate sample' }).click();
  await expect(root.getByRole('status')).toContainText('feature/layout');
  await page.goto('/elements/hook-guard-secrets/');
  await root.getByRole('button', { name: 'Evaluate sample' }).click();
  await expect(root.getByRole('status')).toHaveText('Blocked: sensitive path class. No file was opened.');
});
test('notification produces a provider-shaped local payload but sends nothing', async ({ page }) => {
  await page.goto('/elements/hook-notify-telegram/');
  const root = preview(page);
  await root.getByRole('combobox', { name: 'Event' }).selectOption('completed');
  await root.getByRole('button', { name: 'Build notification payload' }).click();
  await expect(root.getByRole('status')).toHaveText('Payload prepared. No message was sent.');
  expect(JSON.parse(await root.locator('[data-output]').textContent())).toMatchObject({
    text: 'Task completed\nReview the local sample before continuing.',
    disable_web_page_preview: true,
  });
});
test('JSON format and context thresholds operate on actual inputs', async ({ page }) => {
  await page.goto('/elements/hook-auto-format/');
  const root = preview(page);
  await root.getByRole('textbox', { name: 'Sample JSON' }).fill('{"works":true}');
  await root.getByRole('button', { name: 'Format sample' }).click();
  await expect(root.locator('[data-output]')).toHaveText('{ "works": true }');
  await page.goto('/elements/hook-context-monitor/');
  const range = root.getByRole('slider', { name: 'Remaining context, percent' });
  await range.focus();
  await page.keyboard.press('Home');
  await expect(root.getByRole('status')).toHaveText('0% remaining. Urgent.');
});
