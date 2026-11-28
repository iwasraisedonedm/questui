import { expect, test } from '@playwright/test';

const routes = [
  '/operations/',
  '/agent-workbench/',
  '/data-workbench/',
  '/productivity-workbench/',
  '/shell-workbench/',
  '/signal-workbench/',
  '/terminal-workbench/',
  '/widget-workbench/',
  '/advanced/',
  '/playground/button/',
  '/flagships/infrastructure/services/',
  '/widgets/01/',
];

test('application workspaces use the canonical frame without document overflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  for (const route of routes) {
    await page.goto(route);
    const frame = page.locator('.tui-frame--workspace');
    await expect(frame, route).toHaveCount(1);
    const geometry = await frame.evaluate((el) => {
      const rail = getComputedStyle(el, '::before');
      const primary = el.querySelector(':scope > .tui-frame--region');
      return {
        outer: getComputedStyle(el).borderTopWidth,
        gap: rail.top,
        inner: rail.borderTopWidth,
        region: primary && getComputedStyle(primary).getPropertyValue('--tui-semantic-border-region').trim(),
        fits: document.documentElement.scrollWidth <= innerWidth,
      };
    });
    expect(geometry, route).toEqual({ outer: '2px', gap: '2px', inner: '2px', region: '1.5px', fits: true });
  }
});
