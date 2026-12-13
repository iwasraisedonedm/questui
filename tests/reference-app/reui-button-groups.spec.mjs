import { expect, test } from '@playwright/test';
const frame = (page, n) => page.locator('[data-variant-frame="reui-button-group-' + n + '"]');
test.beforeEach(async ({ page }) => page.goto('/reference-variants/', { waitUntil: 'domcontentloaded' }));

test('split scope navigation is local and returns focus on choose and Escape', async ({ page }) => {
  const b = frame(page, 7);
  const summary = b.locator('summary');
  await summary.press('Enter');
  await b.getByRole('button', { name: 'staging', exact: true }).press('Enter');
  await expect(summary).toHaveText(/staging/);
  await expect(summary).toBeFocused();
  await summary.press('Enter');
  await b.getByRole('button', { name: 'main', exact: true }).press('Escape');
  await expect(summary).toBeFocused();
});
test('filter retains scope when clearing its text', async ({ page }) => {
  const b = frame(page, 16);
  await b.locator('summary').press('Enter');
  await b.getByRole('button', { name: 'Archived', exact: true }).press('Enter');
  const field = b.getByRole('searchbox');
  await field.fill('roster');
  await expect(b.getByRole('listitem')).toHaveText('Team roster');
  await b.getByRole('button', { name: 'Clear search' }).press('Space');
  await expect(field).toBeFocused();
  await expect(b.getByRole('listitem')).toHaveCount(2);
});
test('pagination and alignment update native state and visible content', async ({ page }) => {
  const pages = frame(page, 11);
  await pages.getByRole('button', { name: 'Next' }).press('Enter');
  await expect(pages.getByRole('button', { name: '2', exact: true })).toHaveAttribute('aria-current', 'page');
  await expect(pages.getByText(/Release checklist/)).toBeVisible();
  const align = frame(page, 12);
  await align.getByRole('radio', { name: 'right' }).check();
  await expect(align.getByText('Independent text preview')).toHaveCSS('text-align', 'right');
});
test('native counter and independent reaction work from the keyboard', async ({ page }) => {
  const counter = frame(page, 13);
  await counter.getByRole('button', { name: 'Add', exact: true }).press('Space');
  await expect(counter.locator('[data-counter]')).toHaveText('1');
  const like = frame(page, 8).getByRole('button', { name: 'Like', exact: true });
  await like.press('Enter');
  await expect(like).toHaveAttribute('aria-pressed', 'true');
  await expect(frame(page, 8).getByText('Like count: 19.')).toBeVisible();
  await expect(frame(page, 22).getByRole('button', { name: 'Folder' })).toBeDisabled();
});
test('commit intent is observable without running Git', async ({ page }) => {
  const git = frame(page, 18);
  await git.evaluate((node) =>
    node.addEventListener('tui-button-group-action', (event) => node.setAttribute('data-choose', event.detail.value)),
  );
  await git.locator('summary').press('Enter');
  await git.getByRole('button', { name: 'Commit and push' }).press('Enter');
  await expect(git).toHaveAttribute('data-choose', 'Commit and push');
  await expect(git.getByText('Commit and push requested.')).toBeVisible();
});
