import { expect, test } from '@playwright/test';

async function open(page, slug) {
  await page.goto('/tuimorphic/' + slug + '/');
  const root = page.locator('[data-tuimorphic-preview]');
  await expect(root.locator('section > h2').first()).toBeVisible();
  return root;
}

test('action shortcuts are scoped and report true local outcomes', async ({ page }) => {
  const root = await open(page, 'action-button');
  const queue = root.getByRole('button', { name: /Queue/ });
  await queue.focus();
  await queue.press('q');
  await expect(root.getByRole('status')).toHaveText('Local task queued.');
  await queue.press('r');
  await expect(root.getByRole('status')).toHaveText('Local queue reset.');
  await page.getByRole('link', { name: 'UI catalog' }).focus();
  await page.keyboard.press('q');
  await expect(root.getByRole('status')).toHaveText('Local queue reset.');
});

test('date picker marks unavailable days and restores trigger focus', async ({ page }) => {
  const root = await open(page, 'date-picker');
  const trigger = root.getByRole('button', { name: 'Choose maintenance date' });
  await trigger.click();
  const panel = root.getByRole('dialog', { name: 'December 2026' });
  await expect(panel).toBeVisible();
  const date = (iso) => panel.locator('[data-tui-date-value="' + iso + '"]');
  await expect(date('2026-12-12')).toBeDisabled();
  await expect(date('2026-12-07')).toBeFocused();
  await date('2026-12-07').press('ArrowRight');
  await expect(date('2026-12-08')).toBeFocused();
  await date('2026-12-08').press('Enter');
  await expect(root.locator('input[type=date]')).toHaveValue('2026-12-08');
  await expect(trigger).toBeFocused();
  await expect(panel).toBeHidden();
});

test('tree supports arrow expansion, first child and parent movement', async ({ page }) => {
  const root = await open(page, 'tree-view');
  const tree = root.getByRole('tree', { name: 'Workspace files' });
  const src = tree.getByRole('treeitem', { name: 'src', exact: true });
  const file = tree.getByRole('treeitem', { name: 'Panel.astro', exact: true });
  const fixtures = tree.getByRole('treeitem', { name: 'fixtures', exact: true });
  await src.focus();
  await src.press('ArrowRight');
  await expect(file).toBeFocused();
  await file.press('ArrowDown');
  await expect(fixtures).toBeFocused();
  await fixtures.press('ArrowRight');
  await expect(fixtures).toHaveAttribute('aria-expanded', 'true');
  await fixtures.press('ArrowRight');
  await expect(tree.getByRole('treeitem', { name: 'jobs.json', exact: true })).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(fixtures).toBeFocused();
});

test('sidebar can collapse and restore without changing the active document', async ({ page }) => {
  const root = await open(page, 'sidebar-layout');
  const nav = root.getByRole('navigation', { name: 'Job sections' });
  await expect(nav).toBeVisible();
  await root.getByRole('button', { name: 'Hide sidebar' }).click();
  await expect(nav).toBeHidden();
  const show = root.getByRole('button', { name: 'Show sidebar' });
  await expect(show).toHaveAttribute('aria-expanded', 'false');
  await expect(show).toBeFocused();
  await show.press('Enter');
  await expect(nav).toBeVisible();
});

test('dialog and drawer can open locally and return focus on Escape', async ({ page }) => {
  const example = await open(page, 'dialog');
  const review = example.getByRole('button', { name: 'Review release' });
  await review.click();
  await expect(example.getByRole('dialog', { name: 'Review local release' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(review).toBeFocused();
  const drawer = await open(page, 'drawer');
  const runtime = drawer.getByRole('button', { name: 'Show runtime' });
  await runtime.click();
  await expect(drawer.getByRole('dialog', { name: 'Runtime summary' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(runtime).toBeFocused();
});

test('radio, slider, and tabs track keyboard state', async ({ page }) => {
  const radio = await open(page, 'radio');
  const staged = radio.getByRole('radio', { name: 'Staged' });
  await staged.focus();
  await staged.press('ArrowDown');
  await expect(radio.getByRole('radio', { name: 'Immediate' })).toBeChecked();
  const range = await open(page, 'slider');
  await range.getByRole('slider', { name: 'Monitor volume' }).press('ArrowRight');
  await expect(range.getByRole('slider', { name: 'Monitor volume' })).toHaveValue('45');
  const tabs = await open(page, 'tabs');
  const output = tabs.getByRole('tab', { name: 'Output' });
  await output.focus();
  await output.press('ArrowRight');
  await expect(tabs.getByRole('tab', { name: 'Notes' })).toBeFocused();
  await expect(tabs.getByRole('tabpanel')).toContainText('maintenance window');
});

test.describe('Without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('native disclosures, date input, and file links are still available', async ({ page }) => {
    const accord = await open(page, 'accordion');
    await accord.locator('summary').filter({ hasText: 'Rollout' }).click();
    await expect(accord.getByText(/Promote the staging build/)).toBeVisible();
    const date = await open(page, 'date-picker');
    await expect(date.locator('input[type=date]')).toHaveValue('2026-12-07');
    const tree = await open(page, 'tree-view');
    await expect(tree.getByRole('link', { name: 'Panel.astro' })).toBeVisible();
  });
});

test('code copy preserves line breaks in the executable example', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const root = await open(page, 'code-block');
  await root.getByRole('button', { name: 'Copy', exact: true }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe(['# Verify the local snapshot', 'quest verify ./release.json', 'quest report --local'].join('\n'));
});
