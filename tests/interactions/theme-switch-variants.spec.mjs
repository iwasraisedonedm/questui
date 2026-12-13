import { expect, test } from '@playwright/test';

test('direct mode shortcuts and keyboard switch operate only their own panel', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const panel = page.getByRole('region', { name: 'Dispatch settings', exact: true });
  const light = panel.getByRole('button', { name: 'Light mode' });
  const dark = panel.getByRole('button', { name: 'Dark mode' });
  const control = panel.getByRole('switch', { name: 'Dark mode for dispatch' });
  const root = page.locator('html');
  const baseline = await root.getAttribute('data-tui-theme');
  await expect(dark).toHaveAttribute('aria-pressed', 'true');
  await light.press('Enter');
  await expect(light).toHaveAttribute('aria-pressed', 'true');
  await expect(light).toBeFocused();
  await expect(control).not.toBeChecked();
  await expect(panel).toHaveAttribute('data-tui-theme', 'tokyo-night-light');
  const lightBackground = await panel.evaluate((el) => getComputedStyle(el).backgroundColor);
  await control.press('Space');
  await expect(control).toBeChecked();
  await expect(dark).toHaveAttribute('aria-pressed', 'true');
  await expect(panel).toHaveAttribute('data-tui-theme', 'tokyo-night-dark');
  expect(await panel.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toEqual(lightBackground);
  expect(await root.getAttribute('data-tui-theme')).toEqual(baseline);
});

test('animated treatments are independent and honor reduced motion', async ({ page }) => {
  await page.goto('/reference-patterns/');
  const routing = page.getByRole('region', { name: 'Routing panel', exact: true });
  const capacity = page.getByRole('region', { name: 'Capacity panel', exact: true });
  const motion = (node) =>
    node.locator('.tui-toggle__track span').evaluate((el) => getComputedStyle(el, '::after').transitionProperty);
  expect(await motion(routing)).toEqual('transform');
  expect(await motion(capacity)).toEqual('transform');
  await routing.getByRole('switch', { name: 'Dark mode for routing' }).press('Space');
  await expect(routing).toHaveAttribute('data-tui-theme', 'tokyo-night-dark');
  await expect(capacity.getByRole('switch')).toBeChecked();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(
    await routing
      .locator('.tui-toggle__track span')
      .evaluate((el) => getComputedStyle(el, '::after').transitionDuration),
  ).toEqual('0s');
  expect(
    await capacity
      .locator('.tui-toggle__track span')
      .evaluate((el) => getComputedStyle(el, '::after').transitionDuration),
  ).toEqual('0s');
  await routing.getByRole('switch').press('Space');
  await expect(routing).toHaveAttribute('data-tui-theme', 'tokyo-night-light');
});
