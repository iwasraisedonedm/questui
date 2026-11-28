import operations from './batch-01/fixtures.mjs';
import agents from './batch-02/fixtures.mjs';
import analytics from './batch-03/fixtures.mjs';
import delivery from './batch-04/fixtures.mjs';
import product from './batch-05/fixtures.mjs';
import graphics from './batch-06/fixtures.mjs';
import visualData from './batch-07/fixtures.mjs';

export const widgetBatches = [
  {
    id: '01',
    title: 'Operations & observability',
    summary: 'Inspect health, load, incidents, and recovery from one recorded snapshot at a time.',
    entries: operations,
  },
  {
    id: '02',
    title: 'AI & agents',
    summary: 'Inspect run evidence, token budgets, human review, and handoffs without running an agent.',
    entries: agents,
  },
  {
    id: '03',
    title: 'Analytics & data',
    summary: 'Compare measurements, assess coverage, and separate real zeroes from missing data.',
    entries: analytics,
  },
  {
    id: '04',
    title: 'Delivery & developer workflows',
    summary: 'Read builds, releases, tests, and migration evidence without dispatching commands.',
    entries: delivery,
  },
  {
    id: '05',
    title: 'Terminal web & product',
    summary: 'Build technical product pages from ASCII, structured specs, quickstarts, and native navigation.',
    entries: product,
  },
  {
    id: '06',
    title: 'Diagrams & terminal art',
    summary: 'Explain system flows or give a page a distinctive terminal illustration.',
    entries: graphics,
  },
  {
    id: '07',
    title: 'Square data views',
    summary: 'Follow dependencies, scan delivery lanes, and compare loads, distributions and changes.',
    entries: visualData,
  },
].map(({ id, entries, ...batch }) => ({
  ...batch,
  id,
  entries: entries.map((entry) => ({
    ...entry,
    batch: id,
    category: batch.title,
    name: 'widget-' + entry.slug,
    route: '/widgets/' + id + '/#' + entry.slug,
  })),
}));
export const widgetRecipes = widgetBatches.flatMap(({ entries }) => entries);

if (
  widgetBatches.some(({ id, entries }) => entries.length !== ({ '06': 4, '07': 5 }[id] ?? 10)) ||
  new Set(widgetRecipes.map(({ slug }) => slug)).size !== widgetRecipes.length ||
  widgetRecipes.some(
    ({ slug, title, summary, fixture }) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !title || !summary || !fixture,
  )
)
  throw Error('Widget recipe collection counts or documentation are inconsistent.');
