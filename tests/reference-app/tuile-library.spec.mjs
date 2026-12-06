import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { tuileWidgetBlocks } from '../../packages/blocks/src/tuile-recipes/catalog.mjs';

test('pinned Tuile inventory matches the installable catalog one to one', async ({ request }) => {
  const crosswalk = await readFile(new URL('../../docs/references/TUILE-CROSSWALK.md', import.meta.url), 'utf8');
  const links = [
    ...crosswalk.matchAll(/^\| (\w+) \| `\w+` \| \[Installable adaptation\]\(\/blocks\/(tuile-[\w-]+)\/\) \|$/gm),
  ];
  expect(links).toHaveLength(117);
  expect(new Set(links.map((row) => row[1])).size).toBe(117);
  expect(new Set(links.map((row) => row[2])).size).toBe(117);
  const { blocks } = await (await request.get('/block-catalog.json')).json();
  const entries = blocks.filter(({ slug }) => slug.startsWith('tuile-'));
  expect(entries).toHaveLength(120);
  expect(new Set(entries.map(({ slug }) => slug))).toEqual(
    new Set(['tuile-operations-console', 'tuile-composer-desk', 'tuile-monitor-desk', ...links.map((row) => row[2])]),
  );
  const known = new Map(tuileWidgetBlocks.map(({ slug, kind }) => [slug, kind]));
  for (const entry of entries) {
    const response = await request.get(entry.registryUrl);
    expect(response.ok(), entry.slug).toBeTruthy();
    const spec = await response.json();
    expect(spec.name).toBe(entry.name);
    expect(spec.registryDependencies).toEqual(['@questui/theme']);
    expect(new Set(spec.files.map(({ target }) => target)).size).toBe(spec.files.length);
    expect(spec.files.every(({ target, content }) => target && content?.trim())).toBeTruthy();
    if (known.has(entry.slug)) {
      expect(spec.files.some(({ target }) => target.endsWith('/' + known.get(entry.slug) + '.astro'))).toBeTruthy();
    }
  }
});

test('Tuile authored mechanics preserve native state, nesting, and fallback', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await page.goto('/blocks/tuile-option-list/');
  const toggle = page.getByRole('checkbox', { name: 'Show timestamps' });
  await expect(toggle).toBeChecked();
  await toggle.focus();
  await page.keyboard.press('Space');
  await expect(toggle).not.toBeChecked();
  await expect(page.getByRole('spinbutton', { name: 'Retry limit' })).toHaveValue('3');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  await page.goto('/blocks/tuile-activity-graph/');
  await page.getByText('View exact activity values', { exact: true }).click();
  await expect(page.getByRole('region', { name: 'Contribution activity values' }).getByRole('table')).toBeVisible();
  await expect(
    page.getByRole('region', { name: 'Contribution activity values' }).getByRole('rowheader', { name: 'Sun' }),
  ).toBeVisible();

  await page.goto('/blocks/tuile-markdown/');
  await expect(page.getByRole('heading', { name: 'Release notes' })).toBeVisible();
  await expect(page.locator('strong').getByText('ready', { exact: true })).toBeVisible();

  await page.goto('/blocks/tuile-tool-timeline/');
  await expect(page.getByText('Catalog check', { exact: true })).toBeVisible();

  await page.goto('/blocks/tuile-tree-view/');
  const tree = page.getByRole('tree', { name: 'Workspace tree' });
  await expect(tree).toBeVisible();
  const parent = tree.getByRole('treeitem', { name: /^Workspace/ }).first();
  await parent.focus();
  await parent.press('ArrowLeft');
  await expect(parent).toHaveAttribute('aria-expanded', 'false');
});
