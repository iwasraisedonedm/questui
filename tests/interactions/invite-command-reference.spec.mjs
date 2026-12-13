import { expect, test } from '@playwright/test';
const frame = (page) => page.locator('[data-pattern-frame="uiable-command-invite-members"]');

test('invite command searches real collaborator roles and opens review without sending', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto('/reference-patterns/');
  const view = frame(page),
    opener = view.getByRole('button', { name: 'Invite team members' });
  await opener.press('Enter');
  const dialog = view.getByRole('dialog', { name: 'Invite members' }),
    search = dialog.getByRole('searchbox', { name: 'Search commands' });
  await expect(search).toBeFocused();
  await expect(dialog.getByText('Suggested collaborators')).toBeVisible();
  await expect(dialog.getByText('In review', { exact: true })).toBeVisible();
  await search.fill('online designer');
  await expect(dialog.getByRole('link')).toHaveCount(1);
  await search.press('ArrowDown');
  const member = dialog.getByRole('link', { name: /Ari Dean.*Product designer.*Online/ });
  await expect(member).toBeFocused();
  await member.press('Enter');
  await expect(dialog).toBeHidden();
  await expect(view.getByRole('region', { name: 'Review Ari Dean' })).toContainText('#design');
  await view.getByRole('link', { name: 'Draft an onboarding note' }).press('Enter');
  const draft = view.getByRole('textbox', { name: 'Onboarding note' });
  await draft.fill('Read the new project brief.');
  await expect(draft).toHaveValue('Read the new project brief.');
  await opener.press('Enter');
  await search.fill('checklist');
  await search.press('Enter');
  const list = view.getByRole('region', { name: 'Welcome checklist' });
  await list.getByRole('checkbox', { name: 'Review requested access' }).check();
  await expect(list.getByRole('checkbox', { name: 'Review requested access' })).toBeChecked();
  await opener.press('Enter');
  await search.fill('not in the directory');
  await expect(dialog.getByRole('status')).toHaveText('No teammates or actions found.');
  await search.press('Escape');
  await expect(opener).toBeFocused();
});

test('without scripts collaborator review links remain available', async ({ browser }, info) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL: info.project.use.baseURL });
  try {
    await page.goto('/reference-patterns/');
    const view = frame(page);
    await view.getByRole('link', { name: 'Riley Kim', exact: true }).click();
    await expect(view.getByRole('region', { name: 'Review Riley Kim' })).toContainText('Frontend engineer');
  } finally {
    await page.close();
  }
});
