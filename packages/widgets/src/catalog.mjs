import operations from './batch-01/fixtures.mjs';
import agents from './batch-02/fixtures.mjs';
import analytics from './batch-03/fixtures.mjs';
import delivery from './batch-04/fixtures.mjs';
import product from './batch-05/fixtures.mjs';
import graphics from './batch-06/fixtures.mjs';
import visualData from './batch-07/fixtures.mjs';
import flows from './batch-08/fixtures.mjs';
import systems from './batch-09/fixtures.mjs';
import charts from './batch-10/fixtures.mjs';
import specialist from './batch-11/fixtures.mjs';
import structure from './batch-12/fixtures.mjs';
import views from './batch-13/fixtures.mjs';
import { diagramAtlas } from './diagram-atlas.mjs';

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
  {
    id: '08',
    title: 'Workflow diagrams',
    summary: 'Sequence, state machines, journeys, and other handoffs.',
    entries: flows,
  },
  {
    id: '09',
    title: 'Systems & models',
    summary: 'Read deployment, schema, architecture boundaries, and changes.',
    entries: systems,
  },
  {
    id: '10',
    title: 'Comparison charts',
    summary: 'Locate, compare, and measure patterns in categorical and numerical data.',
    entries: charts,
  },
  {
    id: '11',
    title: 'Specialist maps',
    summary: 'Trace flows, causes, evolution, requirements and project scheduling.',
    entries: specialist,
  },
  {
    id: '12',
    title: 'Structure & schedules',
    summary: 'Use trees, calendars, ownership and directed systems diagrams.',
    entries: structure,
  },
  {
    id: '13',
    title: 'Spatial & nested views',
    summary: 'Show layers, feedback, floor zones, and release slices.',
    entries: views,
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
  widgetBatches.some(
    ({ id, entries }) =>
      entries.length !==
      ({ '01': 11, '02': 11, '03': 11, '06': 4, '07': 5, '08': 8, '09': 8, 10: 8, 11: 6, 12: 8, 13: 8 }[id] ?? 10),
  ) ||
  new Set(widgetRecipes.map(({ slug }) => slug)).size !== widgetRecipes.length ||
  widgetRecipes.some(
    ({ slug, title, summary, fixture, supportFiles }) =>
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
      !title ||
      !summary ||
      !fixture ||
      supportFiles?.some((file) => !/^[a-z0-9-]+\.ts$/.test(file)),
  )
)
  throw Error('Widget recipe collection counts or documentation are inconsistent.');

if (
  diagramAtlas.length !== 52 ||
  new Set(diagramAtlas.map(({ slug }) => slug)).size !== diagramAtlas.length ||
  diagramAtlas.some(({ slug }) => !widgetRecipes.some((recipe) => recipe.slug === slug))
)
  throw Error('Diagram atlas requires 52 distinct and resolvable widget routes.');
