import { expect, test } from '@playwright/test';
const path = process.env.REUI_CONVERSATION_TEST_URL ?? '/reference-variants/';
const f = (page, family, i) => page.locator('[data-variant-frame="reui-' + family + '-' + i + '"]');
test.beforeEach(async ({ page }) => page.goto(path, { waitUntil: 'domcontentloaded' }));
test('reaction count, quick reply, and real inline disclosure are accessible', async ({ page }) => {
  const reactions = f(page, 'bubble', 4),
    agree = reactions.getByRole('button', { name: /Agree/ });
  await agree.press('Enter');
  await expect(agree).toHaveAttribute('aria-pressed', 'true');
  await expect(agree).toContainText('1');
  const more = f(page, 'bubble', 5);
  await more.locator('summary').press('Enter');
  await expect(more.getByText(/local keyboard notes/)).toBeVisible();
  const quick = f(page, 'bubble', 6);
  await quick.getByRole('button', { name: 'Looks good' }).press('Enter');
  await expect(quick.getByRole('status')).toContainText('local sample only.');
});
test('shared files and reply editing remain local', async ({ page }) => {
  const files = f(page, 'message', 5);
  await files.getByRole('link', { name: 'Release-notes.txt' }).press('Enter');
  await expect(files.getByText('Local specimen attachment details only.')).toBeVisible();
  const reply = f(page, 'message', 4);
  await reply.getByRole('button', { name: 'Reply', exact: true }).press('Enter');
  await expect(reply.getByRole('textbox', { name: 'Sample reply' })).toBeFocused();
});
test('message navigator focuses the chosen turn and prepending leaves the local thread usable', async ({ page }) => {
  const navigator = f(page, 'message-scroller', 6);
  await navigator.getByRole('button', { name: 'Middle message' }).press('Enter');
  await expect(navigator.locator('[data-chat-row="6"]')).toBeFocused();
  const earlier = f(page, 'message-scroller', 5);
  await earlier.getByRole('button', { name: 'Load earlier sample messages' }).press('Enter');
  await expect(earlier.locator('[data-scroll-content]').getByText('Earlier 1: sample workspace notes.')).toBeVisible();
});
test('sample streaming updates the log and completes without sending', async ({ page }) => {
  const area = f(page, 'message-scroller', 2);
  await area.getByRole('button', { name: 'Run sample reply' }).press('Enter');
  await expect(area.getByRole('log', { name: 'Sample message history' })).toContainText(
    'The sample reply is complete.',
  );
  await expect(area.getByRole('status').filter({ hasText: 'Nothing was sent.' })).toBeVisible();
});
test('questionnaire supports guided optional skip and a cross-question field rule', async ({ page }) => {
  const area = f(page, 'questionnaire', 5);
  await area.getByRole('radio', { name: 'Studio' }).check();
  await area.getByRole('button', { name: 'Next' }).press('Enter');
  await area.getByRole('button', { name: 'Skip optional note' }).press('Enter');
  await expect(area.getByRole('button', { name: 'Finish sample' })).toBeVisible();
  const cross = f(page, 'questionnaire', 6),
    contact = cross.getByRole('textbox', { name: 'Sample contact address' });
  await cross.getByRole('radio', { name: 'Sample email' }).check();
  await expect(contact).toHaveAttribute('required', '');
  await contact.fill('fictional');
  await cross.getByRole('button', { name: 'Finish sample' }).press('Enter');
  await expect(cross.locator('[data-questionnaire-result]')).toContainText('Add a complete sample address');
});
test('a conditional question validates only when its branch is active', async ({ page }) => {
  const branch = f(page, 'questionnaire', 7),
    extra = branch.getByRole('textbox', { name: 'Describe the extra sample check' });
  await expect(extra).toBeHidden();
  await branch.getByRole('radio', { name: 'Yes', exact: true }).check();
  await expect(extra).toBeEnabled();
  await extra.fill('Review the sample tabs.');
  await branch.getByRole('button', { name: 'Finish sample' }).press('Enter');
  await expect(branch.locator('[data-questionnaire-result]')).toHaveText('Sample complete. Nothing was sent.');
});
