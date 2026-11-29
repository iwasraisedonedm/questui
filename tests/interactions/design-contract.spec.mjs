import tokens from '../../packages/ui/src/design-tokens.json' with { type: 'json' };
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const { themes } = tokens;
const densities = ['compact', 'standard', 'comfortable'];
for (const theme of themes)
  for (const density of densities)
    test('contract ' + theme + '/' + density, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto('/components/');
      await page.evaluate(
        ({ theme, density }) => {
          document.documentElement.setAttribute('data-tui-theme', theme);
          document.documentElement.setAttribute('data-tui-density', density);
          document.body.setAttribute('data-tui-theme', theme);
          document.body.setAttribute('data-tui-density', density);
        },
        { theme, density },
      );
      expect(await page.locator('[data-component-entry]').count()).toBeGreaterThanOrEqual(349);
      const result = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        theme: getComputedStyle(document.body).getPropertyValue('--tui-fg').trim(),
        density: getComputedStyle(document.body).getPropertyValue('--tui-density-control').trim(),
      }));
      expect(result.overflow).toBe(false);
      expect(result.theme).not.toBe('');
      expect(result.density).not.toBe('');
      const audit = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(audit.violations).toEqual([]);
    });

test('shared AI and layout widgets expose density-aware anatomy', async ({ page }) => {
  await page.goto('/components/');
  const slugs = [
    'card',
    'dashboard-shell',
    'agent-workspace',
    'agent-status',
    'agent-trace',
    'context-meter',
    'tool-result',
    'tool-approval',
  ];
  for (const slug of slugs) {
    const entry = page.locator('#component-' + slug);
    const widget = entry.locator('.tui-widget').first();
    await expect(widget).toBeAttached();
    await expect(widget.locator('.tui-widget-header').first()).toBeAttached();
    await expect(widget.locator('.tui-widget-body').first()).toBeAttached();
  }
});

test('dashboard and agent workbench share an inset seam that follows their available width', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/components/');
  for (const slug of ['dashboard-shell', 'agent-workspace']) {
    const region = page.locator('#component-' + slug + ' .tui-widget-region').first();
    const group = region.locator('.tui-widget-group--inset');
    const panes = group.locator(':scope > .tui-widget');
    await expect(panes).toHaveCount(2);
    const seams = () =>
      group.evaluate((el) => {
        const [first, second] = el.children;
        const [frame, a, b] = [el, first, second].map((node) => getComputedStyle(node));
        return [
          frame.borderInlineStartWidth,
          a.borderInlineEndWidth,
          a.borderBlockEndWidth,
          b.borderInlineStartWidth,
          b.borderBlockStartWidth,
        ];
      });
    await region.evaluate((el) => {
      el.style.inlineSize = '45rem';
    });
    expect(await seams()).toEqual(['0px', '0px', '0px', '1px', '0px']);
    await region.evaluate((el) => {
      el.style.inlineSize = '26rem';
    });
    expect(await seams()).toEqual(['0px', '0px', '0px', '0px', '1px']);
    await expect(panes.nth(1)).toContainText(slug === 'dashboard-shell' ? 'Dashboard workspace' : 'Prompt area');
  }
});

test('the workbench applies nested themes and densities and demonstrates square 6/1.5/1 frames', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/design-system/');
  const root = page.locator('[data-design-workbench]');
  const theme = page.getByRole('combobox', { name: 'Theme' });
  const density = page.getByRole('combobox', { name: 'Density' });
  const field = page.getByRole('textbox', { name: 'Field' });
  const sample = root.locator('[data-frame-sample]');
  const frameStyles = () =>
    sample.evaluate((el) => {
      const layers = [
        el,
        el.querySelector('.tui-frame--region'),
        el.querySelector('.tui-frame--region > .tui-frame'),
      ].map((node) => {
        const css = getComputedStyle(node);
        return [css.borderInlineStartWidth, css.borderInlineStartStyle, css.borderTopLeftRadius];
      });
      const rail = getComputedStyle(el, '::before');
      const probe = document.createElement('div');
      probe.style.border = '1.5px solid';
      el.append(probe);
      const snapped = getComputedStyle(probe).borderInlineStartWidth;
      probe.remove();
      return {
        layers,
        snapped,
        authored: getComputedStyle(el).getPropertyValue('--tui-semantic-border-region').trim(),
        extraRail: [rail.borderTopWidth, rail.top, rail.pointerEvents],
      };
    });
  const assertWidths = async () => {
    const { layers, snapped, authored, extraRail } = await frameStyles();
    expect(authored).toBe('1.5px');
    expect(layers).toEqual([
      ['2px', 'solid', '0px'],
      [snapped, 'solid', '0px'],
      ['1px', 'solid', '0px'],
    ]);
    expect(extraRail).toEqual(['2px', '2px', 'none']);
    expect(parseFloat(layers[0][0]) + parseFloat(extraRail[0]) + parseFloat(extraRail[1])).toBe(6);
  };
  const title = sample.getByRole('heading', { name: 'WORKSPACE / 6px DOUBLE' });
  const widgetBody = root.locator('.tui-widget-body').first();
  await expect(title).toHaveCSS(
    'background-color',
    await sample.evaluate((el) => getComputedStyle(el).backgroundColor),
  );
  await assertWidths();
  await field.fill('preserve local value');
  for (const name of themes) {
    await theme.selectOption(name);
    await expect(root).toHaveCSS('color-scheme', tokens.lightThemes.includes(name) ? 'light' : 'dark');
    expect(await root.evaluate((el) => getComputedStyle(el).getPropertyValue('--tui-bg').trim())).toBe(
      tokens.palettes[name].bg,
    );
    await expect(root).toHaveAttribute('data-tui-theme', name);
    await expect(page.locator('html')).toHaveAttribute('data-tui-theme', 'tokyo-night-dark');
    const colors = await root.evaluate((el) => {
      const style = getComputedStyle(el);
      const sample = document.createElement('span');
      sample.style.color = 'var(--tui-fg)';
      sample.style.background = 'var(--tui-bg)';
      el.append(sample);
      const expected = getComputedStyle(sample);
      const result = [style.color, expected.color, style.backgroundColor, expected.backgroundColor];
      sample.remove();
      return result;
    });
    expect(colors[0]).toBe(colors[1]);
    expect(colors[2]).toBe(colors[3]);
  }
  for (const [name, minimum] of [
    ['compact', '32px'],
    ['standard', '40px'],
    ['comfortable', '48px'],
  ]) {
    await density.selectOption(name);
    await expect(root).toHaveAttribute('data-tui-density', name);
    await expect(density).toHaveCSS('min-block-size', minimum);
    await expect(widgetBody).toHaveCSS('font-size', '14px');
    await expect(widgetBody).toHaveCSS('line-height', '21px');
    await assertWidths();
  }
  await expect(field).toHaveValue('preserve local value');
  await field.focus();
  await expect(field).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('workspace title cuts the double border, wraps at zoom, and follows logical start in RTL', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/design-system/');
  const frame = page.locator('[data-frame-sample]');
  const title = frame.locator(':scope > .tui-frame-title');
  const untitled = page.locator('[data-frame-untitled]');
  const measure = () =>
    frame.evaluate((el) => {
      const title = el.querySelector('.tui-frame-title');
      const body = el.querySelector('.tui-frame--region');
      const [a, b, c] = [el, title, body].map((x) => x.getBoundingClientRect());
      const outer = parseFloat(getComputedStyle(el).borderTopWidth);
      return {
        outerTop: a.top,
        borderBottom:
          a.top +
          outer +
          parseFloat(getComputedStyle(el, '::before').top) +
          parseFloat(getComputedStyle(el, '::before').borderTopWidth),
        titleTop: b.top,
        titleBottom: b.bottom,
        bodyTop: c.top,
        nearStart:
          getComputedStyle(el).direction === 'rtl'
            ? a.right - b.right < b.left - a.left
            : b.left - a.left < a.right - b.right,
        fits: b.left >= a.left && b.right <= a.right,
      };
    });
  for (const dir of ['ltr', 'rtl']) {
    await frame.evaluate((el, value) => {
      el.dir = value;
    }, dir);
    for (const name of themes) {
      await page.getByRole('combobox', { name: 'Theme' }).selectOption(name);
      const geometry = await measure();
      expect(geometry.titleTop).toBeLessThan(geometry.outerTop);
      expect(geometry.titleBottom).toBeGreaterThanOrEqual(geometry.borderBottom);
      expect(geometry.nearStart).toBe(true);
      await expect(title).toHaveCSS(
        'background-color',
        await frame.evaluate((el) => getComputedStyle(el).backgroundColor),
      );
    }
  }
  await frame.evaluate((el) => {
    el.style.setProperty('--tui-frame-surface', 'var(--tui-raised)');
  });
  await expect(title).toHaveCSS('background-color', await frame.evaluate((el) => getComputedStyle(el).backgroundColor));
  await title.evaluate((el) => {
    el.textContent = '[ A long localized title with aVeryLongUnbrokenIdentifierThatMustStillFit inside the workbench ]';
  });
  expect(await measure()).toMatchObject({ fits: true });
  expect((await measure()).titleBottom).toBeLessThanOrEqual((await measure()).bodyTop);
  await page.setViewportSize({ width: 640, height: 900 });
  await page.locator('[data-design-workbench]').evaluate((el) => {
    el.style.zoom = '2';
  });
  expect(await measure()).toMatchObject({ fits: true });
  expect((await measure()).titleBottom).toBeLessThanOrEqual((await measure()).bodyTop);
  await page.emulateMedia({ forcedColors: 'active' });
  await expect(title).toBeVisible();
  await expect(untitled.locator('.tui-frame-title')).toHaveCount(0);
  await expect(untitled).toHaveCSS('border-top-width', '2px');
  expect(await untitled.evaluate((el) => getComputedStyle(el, '::before').borderTopWidth)).toBe('2px');
});

test('nested frame titles alternate across the top edges and leave the inner border continuous', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/design-system/');
  const frame = page.locator('[data-frame-sample]');
  const region = frame.locator('[data-region-sample]');
  const title = region.getByRole('heading', { name: '1.5px / task region' });
  const inner = region.locator('[data-inner-sample]');
  for (const direction of ['ltr', 'rtl']) {
    await frame.evaluate((el, dir) => {
      el.dir = dir;
    }, direction);
    const result = await region.evaluate((el) => {
      const heading = el.querySelector('h4');
      const rect = el.getBoundingClientRect();
      const label = heading.getBoundingClientRect();
      const rtl = getComputedStyle(el).direction === 'rtl';
      return {
        nearerEnd: rtl
          ? label.left - rect.left < rect.right - label.right
          : rect.right - label.right < label.left - rect.left,
        cutsStroke: label.top < rect.top && label.bottom > rect.top + parseFloat(getComputedStyle(el).borderTopWidth),
        insetFromCorners: label.left > rect.left && label.right < rect.right,
      };
    });
    expect(result).toEqual({ nearerEnd: true, cutsStroke: true, insetFromCorners: true });
    await expect(title).toHaveCSS(
      'background-color',
      await region.evaluate((el) => getComputedStyle(el).backgroundColor),
    );
    await expect(inner).toHaveCSS('border-top-width', '1px');
    await expect(inner.locator('.tui-frame-title')).toHaveCount(0);
  }
  await title.evaluate((el) => {
    el.textContent = 'An intentionally long region title with AnUnbrokenIdentifierThatShouldWrapInsideTheFrame';
  });
  const body = await inner.boundingBox();
  const heading = await region.locator(':scope > .tui-frame-title').boundingBox();
  expect(heading.y + heading.height).toBeLessThanOrEqual(body.y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});

test('legacy Box and card frame choices retain their public rendering hooks', async ({ page }) => {
  await page.goto('/components/');
  const box = page.locator('[data-component-preview="box"] .tui-box--rounded');
  const card = page.locator('[data-component-preview="card"] .tui-widget');
  const double = page.locator('[data-component-preview="card-double"] .tui-card-double');
  await expect(box).toHaveCSS('border-top-left-radius', '0px');
  await expect(card).toHaveCSS('border-top-style', 'solid');
  await expect(double).toHaveCSS('border-top-width', '3px');
  await expect(double).toHaveCSS('border-top-style', 'double');
  await expect(double.locator('.tui-card-double__eyebrow')).toBeVisible();
  await expect(double.locator('.tui-card-double__content')).toContainText('Online');
});

test('reference conformance: responsive reflow, keyboard focus, and textual state', async ({ page, browserName }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/design-system/');
  const root = page.locator('[data-design-workbench]');
  const title = root.getByRole('heading', { name: 'WORKSPACE / 6px DOUBLE' });
  const spinner = root.getByRole('status').filter({ hasText: 'Loading example' });
  const button = root.getByRole('button', { name: 'Primary', exact: true });
  const theme = root.getByRole('combobox', { name: 'Theme' });
  const density = root.getByRole('combobox', { name: 'Density' });
  await expect(spinner.locator('.tui-spinner')).toHaveCSS('animation-name', 'none');
  await expect(root.getByText('Measured progress: 62%')).toBeVisible();
  for (const [width, palette, sizing] of [
    [320, 'dark', 'compact'],
    [390, 'light', 'standard'],
    [768, 'amber', 'comfortable'],
    [1280, 'nord', 'standard'],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await theme.selectOption(palette);
    await density.selectOption(sizing);
    await expect(root).toHaveAttribute('data-tui-theme', palette);
    await expect(root).toHaveAttribute('data-tui-density', sizing);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const contrast = await root.getByText('Measured progress: 62%').evaluate((el) => {
      const luminance = (color) =>
        color
          .match(/[\d.]+/g)
          .slice(0, 3)
          .map(Number)
          .map((n) => n / 255)
          .map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4))
          .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
      let surface = el;
      while (surface && getComputedStyle(surface).backgroundColor === 'rgba(0, 0, 0, 0)')
        surface = surface.parentElement;
      const pair = [luminance(getComputedStyle(el).color), luminance(getComputedStyle(surface).backgroundColor)].sort(
        (a, b) => a - b,
      );
      return (pair[1] + 0.05) / (pair[0] + 0.05);
    });
    expect(contrast).toBeGreaterThanOrEqual(4.5);
    expect(
      await title.evaluate((el) => {
        const frame = el.parentElement.getBoundingClientRect();
        const label = el.getBoundingClientRect();
        return label.left >= frame.left - 1 && label.right <= frame.right + 1;
      }),
    ).toBe(true);
  }
  await density.focus();
  await page.keyboard.press('Tab');
  await expect(button).toBeFocused();
  await expect(button).not.toHaveCSS('outline-style', 'none');
  await expect(root.locator('[data-design-specimen="interaction"]').getByText('[OK] Ready')).toBeVisible();
  if (browserName === 'chromium') {
    await page.emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' });
    await expect(title).toBeVisible();
    await expect(button).not.toHaveCSS('outline-style', 'none');
    const documentAudit = await new AxeBuilder({ page })
      .include('[data-design-workbench]')
      .withRules(['button-name', 'label', 'select-name', 'aria-hidden-focus'])
      .analyze();
    expect(documentAudit.violations).toEqual([]);
  }
});

test('reference conformance: generated HTML and no-JavaScript fallback', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    const response = await page.goto(new URL('/design-system/', test.info().project.use.baseURL).href);
    expect(response?.ok()).toBe(true);
    expect(await response.text()).toContain('Measured progress: 62%');
    await expect(page.getByRole('heading', { name: 'DESIGN SYSTEM' })).toBeVisible();
    await expect(page.getByRole('checkbox', { name: 'Selected', exact: true })).toBeChecked();
    await page.getByRole('checkbox', { name: 'Selected', exact: true }).press('Space');
    await expect(page.getByRole('checkbox', { name: 'Selected', exact: true })).not.toBeChecked();
    await expect(page.getByRole('textbox', { name: 'Field' })).toBeEditable();
  } finally {
    await context.close();
  }
});

test('reference conformance: touch emulation uses native controls', async ({ browser, browserName, baseURL }) => {
  test.skip(browserName !== 'chromium', 'Chromium touch emulation; not physical touch evidence.');
  const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto(new URL('/design-system/', baseURL).href);
    const option = page.getByRole('checkbox', { name: 'Unselected' });
    await expect(option).not.toBeChecked();
    await page.getByText('Unselected', { exact: true }).tap();
    await expect(option).toBeChecked();
  } finally {
    await context.close();
  }
});

test('reference conformance: all design-system families have rendered specimens', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/design-system/');
  for (const family of [
    'color',
    'typography',
    'geometry',
    'spacing',
    'linework',
    'iconography',
    'interaction',
    'motion',
    'elevation',
    'responsive',
    'accessibility',
    'data',
    'theme-authoring',
  ])
    await expect(page.locator('[data-design-specimen="' + family + '"]')).toBeVisible();
  const toggle = page.getByRole('button', { name: 'Toggle preview mode' });
  // Keyboard activation may scroll the page; test geometry relative to the control's row.
  const localBounds = () =>
    toggle.evaluate((node) => {
      const rect = node.getBoundingClientRect();
      const row = node.parentElement.getBoundingClientRect();
      return [rect.left - row.left, rect.top - row.top, rect.width, rect.height];
    });
  const bounds = await localBounds();
  await toggle.press('Space');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  expect(await localBounds()).toEqual(bounds);
  await expect(page.getByRole('textbox', { name: 'Read-only identifier' })).not.toBeEditable();
  await expect(page.getByRole('textbox', { name: 'Invalid identifier' })).toHaveAccessibleDescription(
    'Use letters, digits or hyphens.',
  );
  const preview = page.getByRole('button', { name: 'Constrain specimen' });
  const pane = page.locator('#design-responsive-panes .tui-widget').nth(1);
  await expect(pane).toHaveCSS('border-inline-start-width', '1px');
  await preview.press('Enter');
  await expect(preview).toBeFocused();
  await expect(pane).toHaveCSS('border-inline-start-width', '0px');
  await expect(pane).toHaveCSS('border-block-start-width', '1px');
  const trigger = page.getByRole('button', { name: 'Open design overlay' });
  await trigger.press('Enter');
  await expect(page.getByRole('dialog', { name: 'Design overlay' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await page.getByText('Data table', { exact: true }).click();
  await expect(page.getByText('Linear scale: 0 ms to 24 ms')).toBeVisible();
  await expect(page.getByRole('row', { name: 'Worker 0 ms' })).toBeVisible();
  await expect(page.getByText('Not reported', { exact: true })).toBeVisible();
  await page.setViewportSize({ width: 320, height: 900 });
  const region = page.getByRole('region', { name: 'Wide design example' });
  await region.focus();
  await expect(region).toBeFocused();
  await region.press('ArrowRight');
  await expect.poll(() => region.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});

test('reference conformance: palette drafting validates, preserves preview and exports only passing roles', async ({
  page,
}) => {
  await page.goto('/design-system/');
  const lab = page.getByRole('region', { name: 'CUSTOM THEME / CONTRAST LAB' });
  await page.getByRole('combobox', { name: 'Theme' }).selectOption('light');
  await lab.getByRole('button', { name: 'Load selected preset' }).click();
  await expect(lab.getByRole('status')).toContainText('Contrast passed: all 23');
  const output = lab.getByRole('textbox', { name: 'Validated palette JSON' });
  const palette = JSON.parse(await output.inputValue());
  expect(Object.keys(palette)).toHaveLength(12);
  const sample = lab.locator('[data-custom-preview]');
  const prior = await sample.evaluate((el) => el.style.getPropertyValue('--tui-fg'));
  await lab.getByRole('textbox', { name: 'fg', exact: true }).fill(palette.bg);
  await expect(output).toHaveValue('');
  await lab.getByRole('button', { name: 'Validate and preview' }).click();
  await expect(lab.getByRole('status')).toContainText('Contrast failed');
  await expect(lab.getByRole('listitem').first()).toBeVisible();
  expect(await sample.evaluate((el) => el.style.getPropertyValue('--tui-fg'))).toBe(prior);
  await lab.getByRole('textbox', { name: 'fg', exact: true }).fill('red');
  await lab.getByRole('button', { name: 'Validate and preview' }).click();
  await expect(lab.getByRole('status')).toContainText('Enter an opaque');
  await expect(output).toHaveValue('');
});

test('reference conformance: application panes omit empty slots and keep one available-width seam', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/shell-workbench/');
  const examples = page.locator('[data-app-pane-examples]');
  const admin = page.getByRole('region', { name: 'Administration with menu', exact: true });
  const adminSolo = page.getByRole('region', { name: 'Administration without menu' });
  const ide = page.getByRole('region', { name: 'Editor with both panes' });
  const ideRight = page.getByRole('region', { name: 'Editor with inspector only' });
  const ideSolo = page.getByRole('region', { name: 'Editor without panes' });
  const metrics = async (region) =>
    region.locator('.tui-widget-group > .tui-widget').evaluateAll((panes) =>
      panes.map((pane) => {
        const css = getComputedStyle(pane);
        const rect = pane.getBoundingClientRect();
        return {
          left: rect.left,
          top: rect.top,
          right: rect.right,
          bottom: rect.bottom,
          inline: css.borderInlineStartWidth,
          block: css.borderBlockStartWidth,
        };
      }),
    );
  for (const solo of [adminSolo, ideSolo]) {
    await expect(solo.locator('aside, .tui-widget-footer')).toHaveCount(0);
    const [pane] = await metrics(solo);
    const group = await solo.locator('.tui-widget-group').boundingBox();
    expect(pane.right - pane.left).toBeCloseTo(group.width, 0);
  }
  await expect(ideRight.locator('aside')).toHaveCount(1);
  await expect(ideRight.locator('.tui-widget-footer')).toHaveCount(0);
  await expect(ide.locator('.tui-widget-footer')).toHaveText('Local output');

  for (const width of [1000, 390]) {
    await examples.evaluate((element, value) => {
      element.style.maxInlineSize = value + 'px';
    }, width);
    for (const [region, count] of [
      [admin, 2],
      [ide, 3],
      [ideRight, 2],
    ]) {
      const panes = await metrics(region);
      expect(panes).toHaveLength(count);
      expect([panes[0].inline, panes[0].block]).toEqual(['0px', '0px']);
      for (let index = 1; index < panes.length; index += 1) {
        const previous = panes[index - 1];
        const current = panes[index];
        if (width === 1000) {
          expect([current.inline, current.block]).toEqual(['1px', '0px']);
          expect(current.left).toBeCloseTo(previous.right, 0);
        } else {
          expect([current.inline, current.block]).toEqual(['0px', '1px']);
          expect(current.top).toBeCloseTo(previous.bottom, 0);
        }
      }
    }
  }
  await page.setViewportSize({ width: 320, height: 740 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('reference conformance: keyboard focus clears a sticky pane heading', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 740 });
  await page.goto('/shell-workbench/');
  const list = page.getByRole('region', { name: 'Resource list' });
  const link = (index) => list.getByRole('link', { name: 'Resource ' + index, exact: true });
  await link(8).focus();
  await expect.poll(() => list.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  for (const index of [7, 6, 5, 4, 3, 2, 1]) {
    await page.keyboard.press('Shift+Tab');
    await expect(link(index)).toBeFocused();
    await expect
      .poll(() =>
        link(index).evaluate((element) => {
          const { x, y, width, height } = element.getBoundingClientRect();
          return element.contains(document.elementFromPoint(x + width / 2, y + height / 2));
        }),
      )
      .toBe(true);
  }
});

test('connected surfaces stay square with one uninterrupted group seam', async ({ page }) => {
  await page.setViewportSize({ width: 760, height: 850 });
  await page.goto('/design-system/');
  await page.evaluate(() => {
    const fixture = document.createElement('div');
    fixture.id = 'surface-joins-fixture';
    for (const group of [
      'tui-card-group tui-card-group-connected',
      'tui-panel-group tui-panel-group--horizontal',
      'tui-grid tui-grid--connected',
    ]) {
      const surface = document.createElement('div');
      surface.className = group;
      surface.style.cssText = 'width:36rem;max-width:100%;--tui-card-min:10rem';
      surface.innerHTML = [
        '<div class="tui-box tui-box--double tui-box--shear-top"><span class="tui-box__corners"></span>Box</div>',
        '<section class="tui-card-double"><span class="tui-card-double__eyebrow">Node</span>Card</section>',
        '<section class="tui-frame tui-frame--region">Frame</section>',
        '<section class="tui-widget"><a href="#surface-joins-fixture">Widget</a></section>',
      ].join('');
      fixture.append(surface);
    }
    const standalone = document.createElement('div');
    standalone.className = 'tui-box tui-box--double tui-box--shear-top';
    standalone.textContent = 'Independent box';
    fixture.append(standalone);
    document.querySelector('main').append(fixture);
  });
  const fixture = page.locator('#surface-joins-fixture');
  for (const width of [760, 320]) {
    await page.setViewportSize({ width, height: 850 });
    for (const group of await fixture.locator(':scope > :is(.tui-card-group, .tui-panel-group, .tui-grid)').all()) {
      await expect(group).toHaveCSS('gap', '1px');
      await expect(group).toHaveCSS('padding-top', '1px');
      for (const cell of await group.locator(':scope > *').all()) {
        await expect(cell).toHaveCSS('border-top-width', '0px');
        await expect(cell).toHaveCSS('border-right-width', '0px');
        await expect(cell).toHaveCSS('border-bottom-width', '0px');
        await expect(cell).toHaveCSS('border-left-width', '0px');
        await expect(cell).toHaveCSS('border-radius', '0px');
      }
      expect(await group.locator('.tui-box').evaluate((el) => getComputedStyle(el, '::before').content)).toBe('none');
      await expect(group.locator('.tui-box__corners')).toBeHidden();
      await expect(group.locator('.tui-card-double')).toHaveCSS('margin-top', '0px');
      await expect(group.locator('.tui-card-double__eyebrow')).toHaveCSS('position', 'static');
    }
  }
  const standalone = fixture.locator(':scope > .tui-box');
  await expect(standalone).toHaveCSS('border-inline-start-width', '3px');
  expect(await standalone.evaluate((el) => getComputedStyle(el, '::before').content)).not.toBe('none');
  const grid = fixture.locator('.tui-grid--connected');
  await page.emulateMedia({ forcedColors: 'active' });
  await expect(grid).toHaveCSS('forced-color-adjust', 'none');
  await expect(grid.locator('.tui-widget')).toHaveCSS('forced-color-adjust', 'auto');
  const inkAndCanvas = await grid.evaluate((el) => [
    getComputedStyle(el).backgroundColor,
    getComputedStyle(el.firstElementChild).backgroundColor,
  ]);
  expect(inkAndCanvas[0]).not.toBe(inkAndCanvas[1]);
});
