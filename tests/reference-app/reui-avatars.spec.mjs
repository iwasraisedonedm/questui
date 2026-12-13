import { expect, test } from '@playwright/test';
const frame = (page, n) => page.locator('[data-variant-frame="reui-avatar-' + n + '"]');
test.beforeEach(async ({ page }) => {
  await page.goto('/reference-variants/', { waitUntil: 'domcontentloaded' });
});

test('named portraits load locally and show the named initials if the image fails', async ({ page }) => {
  await page.route('**/intentional-test-missing-portrait.png', (route) => route.abort());
  const portrait = frame(page, 1).getByRole('img', { name: 'Avery Chen', exact: true });
  const img = portrait.locator('img');
  await expect.poll(() => img.evaluate((node) => node.naturalWidth)).toBeGreaterThan(0);
  await img.evaluate((node) => {
    node.src = '/intentional-test-missing-portrait.png';
  });
  await expect(img).toBeHidden();
  await expect(portrait.getByText('AC', { exact: true })).toBeVisible();
  await expect(portrait).toHaveAccessibleName('Avery Chen');
  const fallback = frame(page, 2);
  await expect(fallback.getByRole('img', { name: 'Anonymous user' })).toContainText('?');
});

test('avatar sizing, presence labels and independent unread counts are real', async ({ page }) => {
  const sizes = frame(page, 3).getByRole('img');
  const widths = await sizes.evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().width));
  expect(widths[0]).toBeLessThan(widths[1]);
  expect(widths[1]).toBeLessThan(widths[2]);
  const presence = frame(page, 6);
  await expect(presence.getByRole('img', { name: 'Nia Brooks · Away' })).toBeVisible();
  await expect(presence.getByRole('img', { name: 'Ellis Park · Offline' })).toBeVisible();
  await expect(frame(page, 25).getByLabel('3 more people')).toBeVisible();
  const multi = frame(page, 34);
  await expect(multi.getByRole('img', { name: 'Avery Chen · Online' })).toBeVisible();
  await expect(multi.getByText('3 unread')).toBeVisible();
});

test('named fan reveals its tooltips from focus and Escape does not move focus', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  const fan = frame(page, 24);
  const anchor = fan.getByRole('group', { name: 'Avery Chen' });
  await anchor.focus();
  const tip = fan.getByRole('tooltip', { name: 'Avery Chen' });
  await expect(tip).toBeVisible();
  const spread = fan.locator('.avatar-item').nth(1);
  expect(parseFloat(await spread.evaluate((node) => getComputedStyle(node).marginInlineStart))).toBeGreaterThan(0);
  await anchor.press('Escape');
  await expect(tip).toBeHidden();
  await expect(anchor).toBeFocused();
  await fan.getByRole('group', { name: 'Nia Brooks' }).focus();
  await anchor.focus();
  await expect(tip).toBeVisible();
});

test('profile and add buttons identify intent without pretending to alter a service', async ({ page }) => {
  const add = frame(page, 29);
  await add.evaluate((node) =>
    node.addEventListener(
      'tui-avatar-action',
      (event) => {
        node.setAttribute('data-test-action', event.detail.action);
      },
      { once: true },
    ),
  );
  await add.getByRole('button', { name: 'Add person' }).press('Enter');
  await expect(add).toHaveAttribute('data-test-action', 'add');
  await expect(add.getByText('No invitation was sent.', { exact: false })).toBeVisible();
  const profile = frame(page, 27);
  await profile.getByRole('button', { name: 'View @a.chen' }).press('Space');
  await expect(profile.getByText('Profile action requested.')).toBeVisible();
});

test('loading, optional motion and empty collaborator states remain readable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const loading = frame(page, 30);
  await expect(loading.getByRole('status')).toHaveText('Loading portrait');
  await expect(loading.getByRole('img', { name: 'Avery Chen' })).toHaveAttribute('aria-busy', 'true');
  await expect(frame(page, 28).getByText('No active collaborators')).toBeVisible();
  const pulse = frame(page, 32);
  await pulse.locator('tui-reui-avatars').evaluate((node) => (node.dataset.motion = 'on'));
  await expect(pulse.getByRole('img', { name: 'Avery Chen · Online' })).toHaveCSS('animation-name', 'none');
});

test('account disclosure exposes local views, does not log out, and restores focus', async ({ page }) => {
  const view = frame(page, 35);
  const trigger = view.locator('summary');
  await trigger.press('Enter');
  const invite = view.getByRole('button', { name: 'Invite', exact: true });
  await invite.press('Enter');
  await expect(invite).toHaveAttribute('aria-expanded', 'true');
  const draft = view.getByRole('textbox', { name: 'Invite draft' });
  await draft.fill('test@example.com');
  await view.getByRole('button', { name: 'Sign out' }).press('Enter');
  await expect(view.getByText('No session was changed.', { exact: false })).toBeVisible();
  await draft.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(view.locator('details')).not.toHaveAttribute('open', '');
});
