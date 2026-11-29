import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { widgetBatches } from '../../packages/widgets/src/catalog.mjs';

test('all collections preview their recipes, with no document overflow at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto('/widgets/');
  await expect(page.locator('[data-flagship] h3')).toHaveCount(widgetBatches.length);
  for (const { id, entries } of widgetBatches) {
    await page.goto('/widgets/' + id + '/');
    await expect(page.locator('[data-widget-recipe] > h3')).toHaveCount(entries.length);
    for (const { slug, title } of entries) {
      const entry = page.locator('#' + slug);
      await expect(entry.getByRole('heading', { name: title, exact: true })).toBeVisible();
      await expect(entry.locator('details summary').filter({ hasText: 'Install ' + title })).toHaveCount(1);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Batch ' + id).toBe(true);
  }
});

test('widget recipe inherits palettes and exposes its source and dependency map by keyboard', async ({ page }) => {
  await page.goto('/widgets/01/');
  await expect(page.locator('html')).toHaveAttribute('data-tui-theme', 'tokyo-night-dark');
  await page.getByRole('combobox', { name: 'Site palette', exact: true }).selectOption('rose-pine-dawn');
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
  const entry = page.locator('#service-health-panel');
  await entry.getByText('Dependency map', { exact: true }).press('Enter');
  await entry.getByText('Nodes and connections', { exact: true }).press('Enter');
  await expect(entry.getByText('Gateway → Queue worker', { exact: true })).toBeVisible();
  await entry.getByText('Install Service Health', { exact: true }).press('Enter');
  await expect(entry.getByRole('link', { name: 'View widget source and dependencies' })).toHaveAttribute(
    'href',
    '/r/widget-service-health-panel.json',
  );
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
});

test('recipes stay readable without JavaScript and long code scrolls inside its panel', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 850 } });
  try {
    await page.goto('/widgets/02/#tool-call-transcript');
    const transcript = page.locator('#tool-call-transcript');
    await transcript.getByText('read_report', { exact: true }).click();
    await expect(transcript.getByRole('region', { name: 'Recorded input', exact: true }).first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await page.goto('/widgets/05/#code-quickstart');
    const recipe = page.locator('#code-quickstart');
    await recipe.getByText('Install Code quickstart', { exact: true }).press('Enter');
    await expect(recipe.getByRole('link', { name: 'View widget source and dependencies' })).toBeVisible();
    const code = recipe.getByRole('region', { name: 'Example code' });
    await expect(code).toBeVisible();
    await code.focus();
    expect(await code.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);
    await code.press('ArrowRight');
    await expect.poll(() => code.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  } finally {
    await page.close();
  }
});

test('diagram text alternatives and original art work without JavaScript', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 850 } });
  try {
    await page.goto('/widgets/06/');
    const circuit = page.locator('#decision-circuit');
    const chart = circuit.getByRole('region', { name: 'Decision paths diagram' });
    await chart.focus();
    expect(await chart.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
    await chart.press('ArrowRight');
    await expect.poll(() => chart.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
    await circuit.getByText('Nodes and connections', { exact: true }).press('Enter');
    await expect(circuit.getByText('Scope reviewed? → Publish draft (Yes)', { exact: true })).toBeVisible();
    await expect(circuit.getByText('Scope reviewed? → Revise draft (No)', { exact: true })).toBeVisible();
    await expect(page.getByRole('img', { name: /ASCII sun setting/ })).toBeVisible();
    await expect(page.getByRole('img', { name: /faceted wireframe crystal/ })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  } finally {
    await page.close();
  }
});

test('square data views keep relationships, missing readings, and totals readable without JavaScript', async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 850 } });
  try {
    await page.goto('/widgets/07/');
    const flow = page.locator('#milestone-dependency-map');
    await flow.getByText('Nodes and connections', { exact: true }).press('Enter');
    await expect(flow.getByText('Draft docs → Release ready', { exact: true })).toBeVisible();
    await expect(flow.getByText('Verify build → Release ready', { exact: true })).toBeVisible();
    await expect(page.locator('#delivery-lanes').getByText('No cards', { exact: true })).toBeVisible();

    const load = page.locator('#load-heatmap-panel');
    await expect(
      load.getByRole('row', { name: /^Central/ }).getByRole('cell', { name: '0', exact: true }),
    ).toBeVisible();
    await expect(load.getByRole('row', { name: /^East/ }).getByRole('cell', { name: '—', exact: true })).toBeVisible();
    const distribution = page.locator('#latency-distribution-panel');
    const emptyBin = distribution.locator('.tui-histogram > div').filter({ hasText: /^0$/ });
    await expect(emptyBin.locator('i')).toHaveCSS('height', '0px');
    await expect(emptyBin.locator('span')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await distribution.getByText('Data table', { exact: true }).press('Enter');
    await expect(distribution.getByRole('row')).toHaveCount(6);
    const waterfall = page.locator('#scope-change-waterfall');
    await waterfall.getByText('Data table', { exact: true }).press('Enter');
    await expect(waterfall.getByRole('row', { name: 'Duplicates -2 12' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  } finally {
    await page.close();
  }
});

test('the diagram atlas maps all 52 types to live recipe anchors', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 850 } });
  try {
    await page.goto('/widgets/');
    await page.getByRole('link', { name: /Find a diagram by type/ }).press('Enter');
    await expect(page).toHaveURL('/widgets/diagram-atlas/');
    const rows = page.locator('[data-diagram-type]');
    await expect(rows).toHaveCount(52);
    const links = await rows.getByRole('link').evaluateAll((items) => items.map((link) => link.getAttribute('href')));
    expect(new Set(links).size).toBe(52);
    await page.locator('[data-diagram-type="06"]').getByRole('link').press('Enter');
    await expect(page).toHaveURL(/\/widgets\/08\/#review-state-machine$/);
    await expect(page.locator('#review-state-machine')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  } finally {
    await page.close();
  }
});

test('atlas connector labels fit inside the graphic without touching entity boxes', async ({ page }) => {
  await page.goto('/widgets/09/#entity-relationship-model');
  const svg = page.locator('#entity-relationship-model svg');
  const caption = svg.locator('[data-diagram-edge-label]');
  await expect(caption).toHaveText('1 / opens / 0..*');
  await page.evaluate(() => document.fonts.ready);

  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    const overlap = await svg.evaluate((graphic) => {
      const label = graphic.querySelector('[data-diagram-edge-label]').getBoundingClientRect();
      const view = graphic.getBoundingClientRect();
      return (
        label.left < view.left ||
        label.right > view.right ||
        label.top < view.top ||
        label.bottom > view.bottom ||
        [...graphic.querySelectorAll('[data-diagram-node]')].some((node) => {
          const box = node.getBoundingClientRect();
          return label.left < box.right && label.right > box.left && label.top < box.bottom && label.bottom > box.top;
        })
      );
    });
    expect(overlap, `Connector label collision at ${width}px`).toBe(false);
  }
});

test('trace waterfall preserves overlap, errors and zero or missing durations without browser JavaScript', async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 1100, height: 850 } });
  try {
    await page.goto('/widgets/02/#trace-waterfall');
    const widget = page.getByRole('region', { name: 'Trace waterfall', exact: true });
    await expect(widget.getByText('Recorded extent: 0–480 ms')).toBeVisible();
    const first = widget.getByRole('row', { name: /^Attempt 1/ });
    const retry = widget.getByRole('row', { name: /^Retry/ });
    const lookup = widget.getByRole('row', { name: /^Look up metadata/ });
    await expect(first.getByRole('cell', { name: 'Error', exact: true })).toBeVisible();
    await expect(retry.getByRole('cell', { name: '185 ms', exact: true })).toBeVisible();
    await expect(
      widget.getByRole('row', { name: /^Record handoff/ }).getByRole('cell', { name: '0 ms', exact: true }),
    ).toBeVisible();
    await expect(widget.getByRole('row', { name: /^Archive acknowledgment/ }).getByText('No interval')).toBeVisible();
    await expect(widget.locator('.trace-instant')).toHaveCount(1);
    await expect(widget.locator('script')).toHaveCount(0);
    const bar = (row) => row.locator('.trace-mark').evaluate((el) => el.getBoundingClientRect().toJSON());
    const [a, b, c] = await Promise.all([bar(first), bar(retry), bar(lookup)]);
    expect(a.left).toBeLessThan(c.left);
    expect(a.right).toBeGreaterThan(c.left);
    expect(b.left).toBeGreaterThan(a.right);
    expect(b.left).toBeLessThan(c.right);

    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 850 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
    await page.setViewportSize({ width: 320, height: 850 });
    const region = widget.getByRole('region', { name: 'Trace waterfall: span timings' });
    await region.focus();
    await expect(region).toBeFocused();
    await region.press('ArrowRight');
    await expect.poll(() => region.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  } finally {
    await page.close();
  }
});

test('trace waterfall has no automated accessibility violations', async ({ page }) => {
  await page.goto('/widgets/02/#trace-waterfall');
  expect(
    (await new AxeBuilder({ page }).include('#trace-waterfall').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze())
      .violations,
  ).toEqual([]);
});

test('incident replay aligns events and samples, with exact UTC values available without scripts', async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 940, height: 850 } });
  try {
    await page.goto('/widgets/01/#incident-replay');
    const widget = page.locator('#incident-replay');
    const lane = (name) => widget.locator(`[data-replay-lane="${name}"]`);
    await expect(lane('deploy').locator('.replay-mark')).toHaveCount(2);
    await expect(lane('alert').locator('.replay-mark')).toHaveCount(2);
    await expect(lane('latencyP95Ms').locator('.replay-mark')).toHaveCount(10);
    await expect(lane('errorRatePct').locator('.replay-mark')).toHaveCount(10);
    const deployX = await lane('deploy')
      .locator('.replay-mark')
      .first()
      .evaluate((el) => el.getBoundingClientRect().x);
    const sampleX = await lane('latencyP95Ms')
      .locator('.replay-mark')
      .nth(2)
      .evaluate((el) => el.getBoundingClientRect().x);
    expect(deployX).toBeCloseTo(sampleX, 1);
    await expect(widget.locator('.tui-widget script')).toHaveCount(0);
    await page.setViewportSize({ width: 320, height: 850 });
    const region = widget.getByRole('region', { name: 'Incident replay: aligned timeline' });
    await region.focus();
    await region.press('ArrowRight');
    await expect.poll(() => region.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
    await widget.getByText('Exact events and samples').press('Enter');
    const metrics = widget.getByRole('table', { name: 'Recorded samples' });
    await expect(
      metrics.getByRole('row', { name: /07:00:00 UTC/ }).getByRole('cell', { name: '0', exact: true }),
    ).toBeVisible();
    await expect(
      metrics.getByRole('row', { name: /07:10:00 UTC/ }).getByRole('cell', { name: 'Not recorded', exact: true }),
    ).toHaveCount(2);
    await expect(widget.getByRole('row', { name: /07:04:00 UTC.*Gateway release 2.4.1/ })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  } finally {
    await page.close();
  }
});

test('incident replay has no automated accessibility violations', async ({ page }) => {
  await page.goto('/widgets/01/#incident-replay');
  await page.getByText('Exact events and samples').press('Enter');
  const { violations } = await new AxeBuilder({ page })
    .include('#incident-replay')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(violations).toEqual([]);
});

test('activity calendar shows one cell per UTC day and distinguishes zero from unrecorded counts with no JavaScript', async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 850 } });
  try {
    await page.goto('/widgets/03/#activity-calendar');
    const widget = page.locator('#activity-calendar');
    await expect(widget.locator('[data-activity-day]')).toHaveCount(365);
    await expect(widget.locator('[data-activity-day="2026-01-01"]')).toHaveAttribute('data-activity-level', 'zero');
    await expect(widget.locator('[data-activity-day="2026-01-07"]')).toHaveAttribute('data-activity-level', 'missing');
    const [thursday, sunday, monday] = await Promise.all(
      ['2026-01-01', '2026-01-04', '2026-01-05'].map((date) =>
        widget.locator(`[data-activity-day="${date}"]`).boundingBox(),
      ),
    );
    expect(thursday.x).toBe(sunday.x);
    expect(sunday.y).toBeGreaterThan(thursday.y);
    expect(monday.x).toBeGreaterThan(sunday.x);
    expect(monday.y).toBeLessThan(thursday.y);
    const region = widget.getByRole('region', { name: 'Activity calendar: calendar graphic' });
    await region.focus();
    await region.press('ArrowRight');
    await expect.poll(() => region.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
    await widget.getByText('Exact daily counts').press('Enter');
    await expect(widget.getByRole('row', { name: '2026-01-01 0', exact: true })).toBeVisible();
    await expect(widget.getByRole('row', { name: '2026-01-07 Not recorded', exact: true })).toBeVisible();
    await expect(widget.locator('.tui-widget script')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  } finally {
    await page.close();
  }
});

test('activity calendar has no automated accessibility violations', async ({ page }) => {
  await page.goto('/widgets/03/#activity-calendar');
  await page.getByText('Exact daily counts').press('Enter');
  const { violations } = await new AxeBuilder({ page })
    .include('#activity-calendar')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(violations).toEqual([]);
});

test('box-and-whisker comparison keeps the shared axis and exact statistics readable without JavaScript', async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 850 } });
  try {
    await page.goto('/widgets/03/#box-whisker-comparison');
    const widget = page.locator('#box-whisker-comparison');
    await expect(widget.locator('.box-axis span')).toHaveText(['0', '194']);
    await expect(widget.locator('.box-lane')).toHaveCount(3);
    await expect(widget.locator('.box-row').first().locator('.outlier')).toHaveCount(2);
    await expect(widget.getByText('No recorded samples', { exact: true })).toBeVisible();
    await widget.getByText('Exact distribution statistics').press('Enter');
    const table = widget.getByRole('table', { name: 'Distribution statistics (ms)' });
    await expect(table.getByRole('row', { name: /^Baseline/ }).getByText('194 (×2)')).toBeVisible();
    await expect(table.getByRole('row', { name: /^Pilot/ }).getByRole('cell', { name: 'Not recorded' })).toBeVisible();
    const region = widget.getByRole('region', { name: 'Box-and-whisker comparison: distribution statistics' });
    await region.focus();
    await region.press('ArrowRight');
    await expect.poll(() => region.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
    await expect(widget.locator('.tui-widget script')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  } finally {
    await page.close();
  }
});

test('box-and-whisker comparison has no automated accessibility violations', async ({ page }) => {
  await page.goto('/widgets/03/#box-whisker-comparison');
  await page.getByText('Exact distribution statistics').press('Enter');
  const { violations } = await new AxeBuilder({ page })
    .include('#box-whisker-comparison')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(violations).toEqual([]);
});
