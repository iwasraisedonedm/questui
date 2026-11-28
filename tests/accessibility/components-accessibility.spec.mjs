import tokens from '../../packages/ui/src/design-tokens.json' with { type: 'json' };
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const { themes } = tokens;

test('component catalog passes WCAG 2.2 AA automated checks in every supported theme', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/components/');
  await page.addStyleTag({
    content: '*, *::before, *::after { transition: none !important; animation: none !important; }',
  });
  await page.mouse.move(0, 0);

  for (const theme of themes) {
    await page.locator('html').evaluate((html, value) => {
      html.dataset.tuiTheme = value;
    }, theme);
    const missingTokens = await page.evaluate(() => {
      const styles = getComputedStyle(document.documentElement);
      return [
        '--tui-bg',
        '--tui-panel',
        '--tui-raised',
        '--tui-line',
        '--tui-control-line',
        '--tui-fg',
        '--tui-muted',
        '--tui-accent',
        '--tui-danger',
        '--tui-warning',
        '--tui-success',
      ].filter((token) => !styles.getPropertyValue(token).trim());
    });
    expect(missingTokens, `${theme} theme tokens`).toEqual([]);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const violations = results.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      nodes: violation.nodes.map((node) => ({ target: node.target, summary: node.failureSummary })),
    }));
    expect(violations, `${theme} WCAG 2.2 AA violations: ${JSON.stringify(violations)}`).toEqual([]);
  }
});

test('interactive component targets meet 24 CSS pixels and retain visible focus in every theme', async ({ page }) => {
  await page.goto('/components/');
  const measures = await page.evaluate((themes) => {
    const selector = [
      '.tui-action-button',
      '.tui-control',
      '.tui-choice',
      '.tui-toggle',
      '.tui-tabs__list button:not(:disabled)',
      '.tui-navigation a',
      '.tui-breadcrumbs a[href]',
      '.tui-menu summary',
      '.tui-accordion summary',
      '.tui-popover summary',
      '.tui-tree-view [role="treeitem"][tabindex="0"]',
      '.tui-date-picker__trigger',
      '.tui-codeblock__copy',
      '.tui-dialog-trigger',
      '.tui-view[tabindex="0"]',
    ].join(',');
    const targets = [...document.querySelectorAll(selector)].filter((element) => element.getClientRects().length);
    const sizes = targets
      .map((element) => ({
        name: element.getAttribute('aria-label') ?? element.textContent?.trim().slice(0, 32) ?? element.tagName,
        width: element.getBoundingClientRect().width,
        height: element.getBoundingClientRect().height,
      }))
      .filter((target) => target.width < 24 || target.height < 24);
    const focus = [];
    for (const theme of themes) {
      document.documentElement.dataset.tuiTheme = theme;
      const target = document.querySelector('.tui-dialog-trigger');
      target?.focus();
      const style = target && getComputedStyle(target);
      focus.push({
        theme,
        visible: target?.matches(':focus-visible'),
        outline: style?.outlineStyle,
        width: style?.outlineWidth,
        color: style?.outlineColor,
      });
    }
    return { sizes, focus };
  }, themes);

  expect(measures.sizes, `undersized interactive targets: ${JSON.stringify(measures.sizes)}`).toEqual([]);
  for (const focus of measures.focus) {
    expect(focus.visible, `${focus.theme} keyboard focus`).toBe(true);
    expect(focus.outline, `${focus.theme} outline style`).toBe('solid');
    expect(parseFloat(focus.width ?? '0'), `${focus.theme} outline width`).toBeGreaterThanOrEqual(2);
  }
});

test('reduced motion disables decorative animation and transition across component families', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/components/');

  const spinner = page.locator('[data-component-entry="spinner"] .tui-spinner');
  const glyphSpinner = page.locator('[data-component-entry="spinner"] .tui-spinner__glyph');
  const block = page.locator('[data-component-entry="loader"] .tui-loader--blocks i').first();
  const tooltip = page.locator('[data-component-entry="tooltip"] .tui-tooltip__content');
  await expect.poll(() => spinner.evaluate((element) => getComputedStyle(element).animationName)).toBe('none');
  await expect.poll(() => glyphSpinner.evaluate((element) => getComputedStyle(element).animationName)).toBe('none');
  await expect.poll(() => block.evaluate((element) => getComputedStyle(element).animationName)).toBe('none');
  await expect
    .poll(() => tooltip.evaluate((element) => parseFloat(getComputedStyle(element).transitionDuration)))
    .toBeLessThanOrEqual(0.00001);

  const drawerPreview = page.locator('article[data-component-entry="drawer"]');
  await drawerPreview.getByRole('button', { name: 'Open right details' }).click();
  await expect
    .poll(() =>
      drawerPreview
        .getByRole('dialog', { name: 'right session details' })
        .evaluate((element) => getComputedStyle(element).animationName),
    )
    .toBe('none');
});
