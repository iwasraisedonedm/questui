import operations from './batch-01/fixtures.mjs';

export const widgetBatches = [
  {
    id: '01',
    title: 'Operations & observability',
    summary: 'Inspect health, load, incidents, and recovery from one recorded snapshot at a time.',
    entries: operations,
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
  widgetBatches.some(({ entries }) => entries.length !== 10) ||
  new Set(widgetRecipes.map(({ slug }) => slug)).size !== widgetRecipes.length ||
  widgetRecipes.some(
    ({ slug, title, summary, fixture }) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !title || !summary || !fixture,
  )
)
  throw Error('Widget recipe batches require ten unique, documented specimens each.');
