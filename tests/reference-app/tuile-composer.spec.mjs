import { expect, test } from '@playwright/test';

test('Tuile composer keeps scoped choices, answers, and removals local', async ({ page }) => {
  await page.goto('/blocks/tuile-composer-desk/');
  const root = page.getByRole('region', { name: 'Tuile AI Composer' });
  const draft = root.getByRole('textbox', { name: /Draft prompt/ });
  await root.getByText('Slash commands', { exact: true }).click();
  const commandSearch = root.getByRole('searchbox', { name: 'Find a command' });
  await commandSearch.fill('smrz');
  await expect(root.getByRole('button', { name: /\/summarize/ })).toBeVisible();
  await expect(root.getByRole('button', { name: /\/review/ })).toBeHidden();
  await commandSearch.press('ArrowDown');
  await expect(root.getByRole('button', { name: /\/summarize/ })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(draft).toHaveValue('/summarize ');
  await expect(draft).toBeFocused();

  const mentionSearch = root.getByRole('searchbox', { name: 'Find a mention' });
  await mentionSearch.fill('console');
  await mentionSearch.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(draft).toHaveValue('/summarize @src/console.astro ');
  await root.getByRole('button', { name: 'Explain the diff' }).click();
  await expect(draft).toHaveValue('/summarize @src/console.astro Explain the diff ');
  await root.getByRole('radio', { name: /Show the diff/ }).check();
  await root.getByRole('button', { name: 'Submit answer' }).click();
  await expect(root.getByRole('status')).toHaveText('Answer selected locally.');
  await root.getByRole('button', { name: 'Remove attachment console-spec.md' }).click();
  await expect(root.getByText('console-spec.md', { exact: false })).toHaveCount(0);
  await root.getByRole('button', { name: 'Remove queued message Summarize the completed checks.' }).click();
  await expect(root.getByRole('status')).toHaveText('Queued message removed.');
  await expect(root.getByText('$0.00', { exact: true })).toBeVisible();
  await expect(page).toHaveURL(/\/blocks\/tuile-composer-desk\/$/);
});

test('Tuile composer recipes are installable and readable without scripting', async ({ browser, request }) => {
  const ids = [
    'composer-desk',
    'slash-menu',
    'mention-picker',
    'attachment-chips',
    'mode-badge',
    'harness-status',
    'question-card',
    'plan-view',
    'message-queue',
    'suggestions',
  ];
  for (const id of ids) {
    const response = await request.get('/r/block-tuile-' + id + '.json');
    expect(response.ok(), id).toBeTruthy();
    const manifest = await response.json();
    expect(manifest.registryDependencies).toEqual(['@questui/theme']);
    expect(manifest.files.some(({ target }) => target.endsWith('/TuileComposerDesk.astro'))).toBeTruthy();
  }
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 840 } });
  try {
    const page = await context.newPage();
    await page.goto('/blocks/tuile-composer-desk/');
    await expect(page.getByText('Check keyboard behavior')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Submit answer' })).toBeDisabled();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  } finally {
    await context.close();
  }
});
