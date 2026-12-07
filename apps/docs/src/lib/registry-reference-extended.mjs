import { readFile } from 'node:fs/promises';
import { posix, resolve } from 'node:path';
import { emitRegistryModules } from './registry-dependencies.mjs';

// These 24 native studies already ship in Extended.astro. Reuse the exact
// markup and data so the copy/install output matches the rendered specimen.
export const extendedRecipes = [
  {
    "id": "reui-gantt-1",
    "name": "variant-reui-gantt-1",
    "title": "Rollout progress",
    "extendedFamily": "gantt",
    "extendedIndex": 0
  },
  {
    "id": "reui-gantt-2",
    "name": "variant-reui-gantt-2",
    "title": "Dependent stages",
    "extendedFamily": "gantt",
    "extendedIndex": 1
  },
  {
    "id": "reui-gantt-3",
    "name": "variant-reui-gantt-3",
    "title": "Single-day milestones",
    "extendedFamily": "gantt",
    "extendedIndex": 2
  },
  {
    "id": "reui-icon-tile-1",
    "name": "variant-reui-icon-tile-1",
    "title": "Service glyph",
    "extendedFamily": "icon-tile",
    "extendedIndex": 0
  },
  {
    "id": "reui-icon-tile-2",
    "name": "variant-reui-icon-tile-2",
    "title": "Command prompt",
    "extendedFamily": "icon-tile",
    "extendedIndex": 1
  },
  {
    "id": "reui-icon-tile-3",
    "name": "variant-reui-icon-tile-3",
    "title": "Service legend",
    "extendedFamily": "icon-tile",
    "extendedIndex": 2
  },
  {
    "id": "reui-number-field-7",
    "name": "variant-reui-number-field-7",
    "title": "Fractional measurement",
    "extendedFamily": "number-field",
    "extendedIndex": 6
  },
  {
    "id": "reui-number-field-8",
    "name": "variant-reui-number-field-8",
    "title": "Read-only allocation",
    "extendedFamily": "number-field",
    "extendedIndex": 7
  },
  {
    "id": "hamur-grid-list-1",
    "name": "variant-hamur-grid-list-1",
    "title": "Browse artifacts",
    "extendedFamily": "grid-list",
    "extendedIndex": 0
  },
  {
    "id": "hamur-grid-list-2",
    "name": "variant-hamur-grid-list-2",
    "title": "Select one artifact",
    "extendedFamily": "grid-list",
    "extendedIndex": 1
  },
  {
    "id": "hamur-grid-list-3",
    "name": "variant-hamur-grid-list-3",
    "title": "Select multiple artifacts",
    "extendedFamily": "grid-list",
    "extendedIndex": 2
  },
  {
    "id": "hamur-color-swatch-picker-2",
    "name": "variant-hamur-color-swatch-picker-2",
    "title": "Required explicit choice",
    "extendedFamily": "color-swatch-picker",
    "extendedIndex": 1
  },
  {
    "id": "hamur-color-swatch-picker-3",
    "name": "variant-hamur-color-swatch-picker-3",
    "title": "Unavailable color",
    "extendedFamily": "color-swatch-picker",
    "extendedIndex": 2
  },
  {
    "id": "hamur-date-time-field-1",
    "name": "variant-hamur-date-time-field-1",
    "title": "Local timestamp",
    "extendedFamily": "date-time-field",
    "extendedIndex": 0
  },
  {
    "id": "hamur-date-time-field-2",
    "name": "variant-hamur-date-time-field-2",
    "title": "Maintenance window",
    "extendedFamily": "date-time-field",
    "extendedIndex": 1
  },
  {
    "id": "hamur-date-time-field-3",
    "name": "variant-hamur-date-time-field-3",
    "title": "Second-level precision",
    "extendedFamily": "date-time-field",
    "extendedIndex": 2
  },
  {
    "id": "hamur-meter-group-1",
    "name": "variant-hamur-meter-group-1",
    "title": "Resource utilization",
    "extendedFamily": "meter-group",
    "extendedIndex": 0
  },
  {
    "id": "hamur-meter-group-2",
    "name": "variant-hamur-meter-group-2",
    "title": "Capacity in units",
    "extendedFamily": "meter-group",
    "extendedIndex": 1
  },
  {
    "id": "hamur-meter-group-3",
    "name": "variant-hamur-meter-group-3",
    "title": "Sparse group",
    "extendedFamily": "meter-group",
    "extendedIndex": 2
  },
  {
    "id": "hamur-rating-display-2",
    "name": "variant-hamur-rating-display-2",
    "title": "Ten-point scale",
    "extendedFamily": "rating-display",
    "extendedIndex": 1
  },
  {
    "id": "hamur-rating-display-3",
    "name": "variant-hamur-rating-display-3",
    "title": "Measured zero",
    "extendedFamily": "rating-display",
    "extendedIndex": 2
  },
  {
    "id": "hamur-time-field-1",
    "name": "variant-hamur-time-field-1",
    "title": "Shift start",
    "extendedFamily": "time-field",
    "extendedIndex": 0
  },
  {
    "id": "hamur-time-field-2",
    "name": "variant-hamur-time-field-2",
    "title": "Quiet-hours range",
    "extendedFamily": "time-field",
    "extendedIndex": 1
  },
  {
    "id": "hamur-time-field-3",
    "name": "variant-hamur-time-field-3",
    "title": "Quarter-hour steps",
    "extendedFamily": "time-field",
    "extendedIndex": 2
  }
];

const source = 'apps/docs/src/components/reference-patterns/Extended.astro';

/**
 * @param {string} root
 * @param {typeof extendedRecipes[number]} recipe
 * @param {Map<string,string>} names
 * @param {{ files: {path:string,target:string,type:string}[] }} descriptor
 */
export async function emitExtendedVariant(root, recipe, names, descriptor) {
  const raw = await readFile(resolve(root, source), 'utf8');
  const [setup, body] = raw.split('\n---\n');
  if (!setup || !body) throw Error('Missing extended study source');
  const branches = [...body.matchAll(/^\{family==='([a-z-]+)' && /gm)];
  const branch = branches.findIndex(match => match[1] === recipe.extendedFamily);
  if (branch < 0) throw Error('Missing extended study branch: ' + recipe.id);
  const start = branches[branch].index + branches[branch][0].length;
  const end = branches[branch + 1]?.index ?? body.length;
  const snippet = body.slice(start, end).trim();
  if (!snippet.endsWith('}')) throw Error('Malformed extended study branch: ' + recipe.id);
  const entry = descriptor.files[0];
  const deps = [...new Set([...snippet.matchAll(/<([A-Z][A-Za-z0-9]+)\b/g)].map(match => match[1]))];
  if (!deps.length) throw Error('Missing extended study component: ' + recipe.id);
  const files = new Map();
  const imports = await Promise.all(deps.map(async name => {
    const closure = await emitRegistryModules(root, name, names);
    for (const file of closure) files.set(file.target, file);
    const target = posix.relative(posix.dirname(entry.target), closure[0].target);
    return 'import ' + name + ' from ' + JSON.stringify(target) + ';';
  }));
  const data = [...setup.matchAll(/^const (artifacts|palette|tasks) = [\s\S]*?;$/gm)]
    .filter(match => new RegExp('\\b' + match[1] + '\\b').test(snippet))
    .map(match => match[0]);
  const content = [
    '---', ...imports, 'interface Props { id?: string }',
    'const { id = ' + JSON.stringify(recipe.id + '-') + ' + crypto.randomUUID() } = Astro.props;',
    'const index: number = ' + recipe.extendedIndex + ';',
    ...data, '---', '{' + snippet, '',
  ].join('\n');
  return { ...descriptor, files: [{ ...entry, content }, ...files.values()] };
}
