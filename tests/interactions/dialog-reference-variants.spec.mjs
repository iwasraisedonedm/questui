import { expect, test } from '@playwright/test';

const area = (page, id) => page.locator('[data-pattern-frame="' + id + '"]');

test('reader focuses its heading, scrolls with keyboard and closes to the opener', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/reference-patterns/');
  const card = area(page, 'dialog-details');
  const opener = card.getByRole('button', { name: 'Review run policy' });
  await opener.press('Enter');
  const dialog = card.getByRole('dialog', { name: 'Review run policy' });
  await expect(dialog.getByRole('heading')).toBeFocused();
  const scroll = dialog.getByRole('region', { name: 'Policy details' });
  await scroll.focus();
  await scroll.press('End');
  await expect.poll(() => scroll.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  await dialog.getByRole('button', { name: 'Done' }).press('Enter');
  await expect(opener).toBeFocused();
});

test('nested Cancel and Escape restore focus and do not reapply a prior Save', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const card = area(page, 'dialog-nested');
  const outer = card.getByRole('button', { name: 'View profile' });
  await outer.press('Enter');
  const parent = card.locator('#study-profile');
  const edit = parent.getByRole('button', { name: 'Edit profile' });
  const child = card.getByRole('dialog', { name: 'Edit profile' });
  await edit.press('Enter');
  const input = child.getByRole('textbox', { name: 'Display name' });
  await expect(input).toBeFocused();
  await input.fill('Dana Patel');
  await child.getByRole('button', { name: 'Save' }).press('Enter');
  await expect(edit).toBeFocused();
  await expect(parent.locator('[data-profile-name]')).toHaveText('Dana Patel');
  await edit.press('Enter');
  await input.fill('Not saved');
  await input.press('Escape');
  await expect(edit).toBeFocused();
  await expect(parent.locator('[data-profile-name]')).toHaveText('Dana Patel');
  await edit.press('Enter');
  await input.clear();
  await child.getByRole('button', { name: 'Cancel' }).press('Enter');
  await expect(edit).toBeFocused();
  await edit.press('Escape');
  await expect(outer).toBeFocused();
});

test('destructive alert starts on Cancel and requires an explicit confirm', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const card = area(page, 'alert-dialog-destructive');
  const opener = card.getByRole('button', { name: 'Discard draft' });
  await opener.press('Enter');
  const modal = card.getByRole('alertdialog');
  await expect(modal.getByRole('button', { name: 'Cancel' })).toBeFocused();
  await page.mouse.click(2, 2);
  await expect(modal).toBeVisible();
  await modal.getByRole('button', { name: 'Cancel' }).press('Enter');
  await expect(card.locator('[data-discard-draft]')).toBeVisible();
  await expect(opener).toBeFocused();
  await opener.press('Enter');
  await modal.getByRole('button', { name: 'Discard draft' }).press('Enter');
  const restore = card.getByRole('button', { name: 'Restore sample draft' });
  await expect(restore).toBeFocused();
  await expect(card.locator('[data-discard-draft]')).toBeHidden();
  await restore.press('Enter');
  await expect(card.locator('[data-discard-draft]')).toBeVisible();
});
