import { expect, test } from '@playwright/test';
const frame = (page, id) => page.locator('[data-pattern-frame="nine-' + id + '-demo"]');
const item = (popup, name) => popup.getByRole('menuitem', { name, exact: true });

test('context menu supports pointer and Shift+F10, nested Escape, and real document state', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto('/reference-patterns/');
  const view = frame(page, 'context-menu'),
    target = view.getByRole('group', { name: 'Preview actions target' });
  await target.press('Shift+F10');
  const menu = view.getByRole('menu', { name: 'Preview actions' });
  await expect(item(menu, 'Back')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(item(menu, 'Forward')).toBeFocused();
  await expect(item(menu, 'Forward')).toHaveAttribute('aria-disabled', 'true');
  await page.keyboard.press('Enter');
  await expect(menu).toBeVisible();
  const more = item(menu, 'More');
  await more.press('ArrowRight');
  const child = view.getByRole('menu', { name: 'More', exact: true });
  await expect(item(child, 'Save catalog as JSON')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(more).toBeFocused();
  await expect(child).toBeHidden();
  await menu.getByRole('menuitemcheckbox', { name: 'Show full URL' }).press('Space');
  await expect(view.locator('[data-context-url]')).toBeVisible();
  const surface = view.locator('[data-context-scroll]');
  const originalSize = await surface.evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
  await menu.getByRole('menuitemradio', { name: '150%' }).press('Space');
  await expect(menu.getByRole('menuitemradio', { name: '100%' })).toHaveAttribute('aria-checked', 'false');
  await expect
    .poll(() => surface.evaluate((e) => parseFloat(getComputedStyle(e).fontSize)))
    .toBeCloseTo(originalSize * 1.5);
  await page.keyboard.press('Escape');
  await expect(target).toBeFocused();
  await target.click({ button: 'right' });
  await item(menu, 'Back').press('Enter');
  await expect(view.getByRole('link', { name: 'Open operations guide' })).toHaveAttribute('href', '/operations-guide/');
});

test('menubar changes groups and nested directions, updates actual editor and view', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto('/reference-patterns/');
  const view = frame(page, 'menubar'),
    bar = view.getByRole('menubar');
  const file = item(bar, 'File'),
    edit = item(bar, 'Edit'),
    display = item(bar, 'View');
  await file.press('ArrowRight');
  await expect(edit).toBeFocused();
  await edit.press('ArrowRight');
  await expect(display).toBeFocused();
  await display.press('ArrowDown');
  const popup = view.getByRole('menu', { name: 'View' });
  const appearance = item(popup, 'Appearance');
  await expect(appearance).toBeFocused();
  await appearance.press('ArrowRight');
  const submenu = view.getByRole('menu', { name: 'Appearance' });
  await expect(submenu.getByRole('menuitemradio', { name: 'System' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Space');
  await expect(view.locator('[data-menu-editor]')).toHaveAttribute('data-tui-theme', 'tokyo-night-day');
  await page.keyboard.press('ArrowLeft');
  await expect(appearance).toBeFocused();
  await popup.getByRole('menuitemcheckbox', { name: 'Show toolbar' }).press('Space');
  await expect(view.locator('[data-editor-tools]')).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(display).toBeFocused();
  await file.press('ArrowDown');
  await item(view.getByRole('menu', { name: 'File' }), 'New file').press('Enter');
  const draft = view.getByRole('textbox', { name: 'Release notes draft' });
  await expect(draft).toHaveValue('');
  await draft.fill('Draft alpha');
  await edit.press('ArrowDown');
  await item(view.getByRole('menu', { name: 'Edit' }), 'Undo').press('Enter');
  await expect(draft).toHaveValue('');
  await edit.press('ArrowDown');
  await item(view.getByRole('menu', { name: 'Edit' }), 'Redo').press('Enter');
  await expect(draft).toHaveValue('Draft alpha');
});

test('dropdown controls real playback, sorting and playlist state', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto('/reference-patterns/');
  const view = frame(page, 'dropdown-menu'),
    button = view.getByRole('button', { name: 'Playback controls' });
  const popup = view.getByRole('menu', { name: 'Playback controls' }),
    audio = view.locator('audio');
  await audio.evaluate((e) => (e.muted = true));
  await button.press('Enter');
  await popup.getByRole('menuitemcheckbox', { name: 'Repeat', exact: true }).press('Space');
  await expect(audio).toHaveJSProperty('loop', true);
  await item(popup, 'Play').press('Enter');
  await expect.poll(() => audio.evaluate((e) => e.paused)).toBe(false);
  await button.press('Enter');
  await item(popup, 'Pause').press('Enter');
  await expect(audio).toHaveJSProperty('paused', true);
  await button.press('Enter');
  await popup.getByRole('menuitemradio', { name: 'Title' }).press('Space');
  const list = view.getByRole('list', { name: 'Audio queue' });
  await expect(list.getByRole('link').first()).toHaveText('Night Signal');
  await item(popup, 'Next').press('Enter');
  await expect(audio).toHaveAttribute('src', /night-signal.wav$/);
  await button.press('Enter');
  await item(popup, 'Add to playlist').press('ArrowRight');
  await item(view.getByRole('menu', { name: 'Add to playlist' }), 'Jazz').press('Enter');
  await expect(view.getByRole('region', { name: 'Local playlists' })).toContainText('Jazz: Night Signal');
});
