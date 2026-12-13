import { expect, test } from '@playwright/test';
const panel = (page) => page.locator('[data-elements-preview]');
test('composer adds actual local transcript entries and an explicitly simulated reply', async ({ page }) => {
  await page.goto('/elements/chat/');
  const p = panel(page),
    draft = p.getByRole('textbox', { name: 'Local draft' });
  await draft.fill('Review each fixture.');
  await draft.press('Control+Enter');
  await expect(p.getByRole('status')).toHaveText('Two local messages added: your draft and the simulated reply.');
  await expect(p.getByRole('list', { name: 'Local transcript' })).toContainText('Review each fixture.');
  await expect(p.getByRole('list', { name: 'Local transcript' })).toContainText(
    'Nothing was sent outside this preview.',
  );
  await expect(draft).toHaveValue('');
});
test('suggestion is editable and does not auto-submit', async ({ page }) => {
  await page.goto('/elements/suggested-actions/');
  const p = panel(page);
  await p.getByRole('button', { name: 'Show remaining checks' }).click();
  const draft = p.getByRole('textbox', { name: 'Local draft' });
  await expect(draft).toHaveValue('Show remaining checks');
  await expect(draft).toBeFocused();
  await expect(p.getByRole('status')).toContainText('Review before saving');
});
test('message filtering keeps only chosen speaker visible', async ({ page }) => {
  await page.goto('/elements/messages/');
  const p = panel(page);
  await p.getByLabel('Filter messages').selectOption('answer');
  await expect(p.getByRole('status')).toHaveText('1 local message.');
  await expect(p.locator('[data-kind="question"]:visible')).toHaveCount(0);
  await expect(p.locator('[data-kind="answer"]:visible')).toHaveCount(1);
});
