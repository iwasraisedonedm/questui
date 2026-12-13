import { expect, test } from '@playwright/test';
const frame = (page, id = 'demo') => page.locator('[data-pattern-frame="nine-toolbar-' + id + '"]');

test('brief toolbar moves focus independently of mode, format and committed prompt', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto('/reference-patterns/');
  const view = frame(page),
    bar = view.getByRole('toolbar', { name: 'Brief display modes' });
  const rationale = bar.getByRole('checkbox', { name: 'Show rationale' }),
    sources = bar.getByRole('checkbox', { name: 'Include source links' });
  await rationale.focus();
  await page.keyboard.press('ArrowRight');
  await expect(sources).toBeFocused();
  await expect(rationale).not.toBeChecked();
  await expect(sources).toBeChecked();
  await sources.press('Space');
  await expect(view.getByRole('link', { name: 'Reference catalog source' })).toBeHidden();
  await sources.press('Home');
  await expect(rationale).toBeFocused();
  await rationale.press('Space');
  await expect(view.getByText(/^Rationale:/)).toBeVisible();
  await rationale.press('Tab');
  const format = view.getByRole('combobox', { name: 'Output format' });
  await expect(format).toBeFocused();
  await format.selectOption('checklist');
  const editor = view.locator('summary').filter({ hasText: 'Edit prompt template' });
  await editor.press('Enter');
  const draft = view.getByRole('textbox', { name: 'Prompt template' });
  await expect(draft).toBeFocused();
  await draft.fill('Check the index\nConfirm the install');
  await draft.press('ArrowLeft');
  await expect(draft).toBeFocused();
  await view.getByRole('button', { name: 'Save prompt' }).click();
  await expect(editor).toBeFocused();
  await expect(view.locator('[data-brief-text]')).toHaveText('[ ] Check the index [ ] Confirm the install');
  await editor.press('Enter');
  await draft.fill('Discard this');
  await view.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(view.locator('[data-brief-template]')).toHaveValue('Check the index\nConfirm the install');
});

test('file toolbar changes actual layout and uses real filter and owned draft actions', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto('/reference-patterns/');
  const view = frame(page, 'file-explorer-demo'),
    layout = view.getByRole('toolbar', { name: 'File layout' });
  const list = view.getByRole('list', { name: 'Published files' }),
    menu = view.locator('summary').filter({ hasText: 'More file actions' });
  await layout.getByRole('button', { name: 'List' }).press('ArrowRight');
  const grid = layout.getByRole('button', { name: 'Grid' });
  await expect(grid).toBeFocused();
  await grid.press('Enter');
  await expect(grid).toHaveAttribute('aria-pressed', 'true');
  await expect(list).toHaveAttribute('data-layout', 'grid');
  const search = view.getByRole('searchbox', { name: 'Search files' });
  await search.fill('toolbar');
  await expect(list.getByRole('listitem')).toHaveCount(1);
  await menu.press('Enter');
  await view.getByRole('button', { name: 'Get info' }).click();
  await expect(view.getByRole('region', { name: 'Item information' })).toBeVisible();
  await menu.press('Enter');
  await view.getByRole('button', { name: 'New folder' }).press('Enter');
  const modal = view.getByRole('dialog', { name: 'New folder' });
  await modal.getByRole('textbox', { name: 'Name' }).fill('Release notes');
  await modal.getByRole('button', { name: 'Create draft' }).press('Enter');
  await expect(modal).toBeHidden();
  await expect(list.getByRole('radio', { name: 'Select Release notes' })).toBeChecked();
  await expect(view.getByRole('status').first()).toHaveText('Created local draft folder: Release notes.');
  await menu.press('Enter');
  await expect(view.getByRole('button', { name: 'Open in new tab' })).toBeDisabled();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
});
