import { elementsRecipes } from '../registry-elements.mjs';
import { chartGalleryRecipes } from '../registry-chart-gallery.mjs';
import { tuiRsRecipes } from '../registry-tui-rs.mjs';
import { promptuiRecipes } from '../registry-promptui.mjs';
import { webtuiRecipes } from '../registry-webtui.mjs';
import { termcnRecipes } from '../registry-termcn.mjs';
import { srclRecipes } from '../registry-srcl.mjs';
import { tuimorphicRecipes } from '../registry-tuimorphic.mjs';
import { ratatuiRecipes } from '../registry-ratatui.mjs';
import { textfoxRecipes } from '../registry-textfox.mjs';
import { openTuiRecipes } from '../registry-opentui.mjs';
import { bubbleTeaRecipes } from '../registry-bubble-tea.mjs';
import { pixelUiRecipes } from '../registry-pixel-ui.mjs';
import components from '../../../public/component-catalog.json';
import screenshots from './screenshots.json';
import { lipGlossRecipes } from '../registry-lip-gloss.mjs';
import { rockawayRecipes } from '../registry-rockaway.mjs';
import { textualWidgets } from '../registry-textual.mjs';
import { typeuiTerminal } from '../registry-typeui.mjs';
import { blocks } from '../../../../../packages/blocks/src/catalog.mjs';
import { illustrationFamilies } from '../../../../../packages/blocks/src/illustrations/illustration-catalog.mjs';
import { widgetRecipes } from '../../../../../packages/widgets/src/catalog.mjs';
import { diagramAtlas } from '../../../../../packages/widgets/src/diagram-atlas.mjs';
import { applicationStarters } from '../../../../../templates/application-catalog.mjs';
import { pageGroups } from '../../../../../templates/publication/catalog.mjs';
import { catalogFamilies } from '../catalog-families.mjs';
import { illustrationPlateRegistry } from '../registry-illustration-plates.mjs';
import { catalogCollections } from './collections.mjs';

const sections = new Map(catalogFamilies.map(({ id, label }) => [id, label]));
const diagramTypes = new Map(diagramAtlas.map(({ slug, type }) => [slug, type]));
const foundation = new Set([
  'Box',
  'Grid',
  'GridItem',
  'SectionFrame',
  'Heading',
  'Text',
  'Label',
  'Separator',
  'Divider',
]);
const extraMotion = new Set(['BorderBeam', 'TypingIndicator', 'Spinner', 'Loader']);
const relatedParts = new Map([
  ['CardDouble', 'Card'],
  ['GridItem', 'Grid'],
  ['BorderBeam', 'Border motion'],
  ['AnimatedCounter', 'Counter motion'],
  ['Marquee', 'Marquee'],
  ['Reveal', 'Reveal'],
  ['Loader', 'Loading indicators'],
  ['Spinner', 'Loading indicators'],
  ['TypingIndicator', 'Typing indicator'],
  ...['Typewriter', 'TextScramble', 'CharacterReveal', 'TextGlitch', 'CursorBlink'].map((name) => [
    name,
    'Text motion',
  ]),
]);
const relatedSections = new Map([
  ['Card', 'Cards & containers'],
  ['CardDouble', 'Cards & containers'],
  ['Grid', 'Layout foundations'],
  ['GridItem', 'Layout foundations'],
]);
const titleFromKind = (kind) => kind.replace(/([a-z])([A-Z])/g, '$1 $2');

const componentEntries = components.components.map(({ slug, name, family, usageUrl, registryUrl }) => ({
  id: slug,
  title: name,
  preview: usageUrl,
  registryUrl,
  section: relatedSections.get(name) ?? sections.get(family) ?? family,
  group: relatedParts.get(name) ?? name,
  category:
    family === 'motion' || extraMotion.has(name)
      ? 'animations'
      : family === 'design-primitives' || foundation.has(name)
        ? 'primitives'
        : 'components',
}));

const collator = new Intl.Collator('en', { numeric: true });
const sorted = (a, b) => collator.compare(a, b);
const nameKey = (name) =>
  name
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '');

/**
 * @typedef {{id: string, title: string, preview: string, reference?: string, registryUrl?: string, codeUrl?: string, note?: string, screenshot?: string}} Item
 * @typedef {Item & {section: string, group: string}} Entry
 */

/** @param {Entry[]} entries */
function organize(entries) {
  const byName = Map.groupBy(entries, ({ title }) => nameKey(title));
  // Identically named items belong together even if their original subjects differ.
  const location = (/** @type {Entry} */ entry) => {
    const peers = byName.get(nameKey(entry.title)) ?? [];
    return peers.length > 1 ? { section: 'Shared names', group: peers[0].title } : entry;
  };
  return [...Map.groupBy(entries, (entry) => location(entry).section)]
    .sort(([a], [b]) => sorted(a, b))
    .map(([label, members]) => ({
      label,
      families: [...Map.groupBy(members, (entry) => location(entry).group)]
        .sort(([a], [b]) => sorted(a, b))
        .map(([name, variants]) => ({
          name,
          items: variants
            .map(({ section: _section, group: _group, ...item }) => item)
            .sort((a, b) => sorted(a.title, b.title) || sorted(a.id, b.id)),
        })),
    }));
}

/** @param {string} id @param {string} title @param {string} description @param {string} gallery @param {Entry[]} entries @param {Record<string,string>} [screenshotsForDirectory] */
function directory(id, title, description, gallery, entries, screenshotsForDirectory) {
  if (!entries.length || new Set(entries.map((entry) => entry.id)).size !== entries.length)
    throw Error('Empty directory or repeated item ID: ' + id);
  const catalogScreenshots = screenshotsForDirectory ?? /** @type {Record<string, Record<string, string>>} */ (screenshots)[id] ?? {};
  if (Object.keys(catalogScreenshots).some((key) => !entries.some((entry) => entry.id === key)))
    throw Error('Unknown screenshot ID in ' + id);
  return {
    id, title, description, gallery, count: entries.length,
    screenshotCount: Object.keys(catalogScreenshots).length,
    copyCount: entries.filter((entry) => entry.codeUrl || entry.registryUrl).length,
    sections: organize(entries.map((entry) => ({ ...entry, screenshot: catalogScreenshots[entry.id] }))),
  };
}

/** @param {string} category @param {(entry: (typeof componentEntries)[number]) => string} section */
const exportsFor = (category, section) =>
  componentEntries
    .filter((entry) => entry.category === category)
    .map(({ category: _category, ...entry }) => ({
      ...entry,
      section: section(entry),
    }));
/** @param {(typeof widgetRecipes)[number]} recipe */
const widget = ({ name, title, category, route }) => ({
  id: name,
  title,
  preview: route,
  registryUrl: '/r/' + name + '.json',
  section: category,
  group: title,
});
const workbenchArtifacts = new Map([
  ['/comparison-workbench/', '/code/workbench-comparison-workbench.json'],
  ['/interaction-workbench/', '/code/workbench-interaction-workbench.json'],
]);
const widgetRegistryByRoute = new Map(widgetRecipes.map(({name,route})=>[route,'/r/'+name+'.json']));
/** @param {string} family @param {string} plate @param {string} [href] */
export function illustrationResource(family, plate, href) {
  return {
    registryUrl: href ? widgetRegistryByRoute.get(href) : illustrationPlateRegistry(family,plate),
    codeUrl: href ? workbenchArtifacts.get(href) : undefined,
  };
}

const nativePreviews = new Map([
  ...components.components.map(({slug, usageUrl}) => [slug, usageUrl]),
  ...blocks.map(({name, route}) => [name, route]),
  ...widgetRecipes.map(({name, route}) => [name, route]),
]);
export const typeuiEntries = typeuiTerminal.map(({slug, title, category, source, resource, recipe}) => {
  const preview = recipe ? '/typeui-terminal/' + slug + '/' : nativePreviews.get(resource);
  if (!preview) throw new Error('Missing terminal resource: ' + resource);
  return {
    id: slug, title, section: category, group: title, reference: source, preview,
    registryUrl: '/r/' + resource + '.json',
    note: recipe ? 'Original terminal recipe' : 'Uses an existing quesTUI implementation',
  };
});

const directorySources = [
  directory(
    'components',
    'Components',
    'Reusable controls, content and UI patterns.',
    '/components/browse/',
    exportsFor('components', (entry) => entry.section),
  ),
  directory(
    'primitives',
    'Primitives',
    'Low-level structure, type, linework and visual building blocks.',
    '/components/browse/design-primitives/',
    exportsFor('primitives', (entry) => entry.section),
  ),
  directory(
    'blocks',
    'Blocks',
    'Ready-to-place sections and workbenches. Shared implementations are grouped without changing install IDs.',
    '/blocks/',
    blocks.map(({ name, title, route, category, kind }) => ({
      id: name,
      title,
      preview: route,
      registryUrl: '/r/' + name + '.json',
      section: category,
      group: titleFromKind(kind),
    })),
  ),
  directory(
    'illustrations',
    'Illustrations',
    'Static terminal artwork. Existing references that share one scene retain every reference ID.',
    '/illustrations/',
    illustrationFamilies.flatMap((family) =>
      family.entries.map(({ plateId, name, references, href }) => ({
        id: family.slug + '/' + plateId,
        title: name,
        preview: family.route + '#' + plateId,
        ...illustrationResource(family.slug,plateId,href),
        section: family.title,
        group: name,
        note: references.join(' / '),
      })),
    ),
  ),
  directory(
    'pages',
    'Pages',
    'Full-page compositions grouped by page type, with all layouts intact.',
    '/pages/',
    pageGroups.flatMap(({ label, route, variants }) =>
      variants.map(({ kind, variant, title, preview }) => ({
        id: kind + '/' + variant,
        title,
        preview,
        codeUrl: '/code/page-' + kind + '-' + variant + '.json',
        section: 'Page types',
        group: label,
        note: route,
      })),
    ),
  ),
  directory(
    'animations',
    'Animations',
    'Opt-in effects and animated indicators. The previews document accessible and reduced-motion behavior.',
    '/terminal-study/#motion',
    exportsFor('animations', () => 'Motion patterns'),
  ),
  directory(
    'widgets',
    'Widgets',
    'Self-contained panels for a single task, using caller-owned data.',
    '/widgets/',
    widgetRecipes.filter(({ slug }) => !diagramTypes.has(slug)).map(widget),
  ),
  directory(
    'diagrams',
    'Diagrams',
    'Data and system diagrams indexed by type. These recipes live in the widgets workspace.',
    '/widgets/diagram-atlas/',
    widgetRecipes.flatMap((recipe) => {
      const type = diagramTypes.get(recipe.slug);
      return type ? [{ ...widget(recipe), group: type }] : [];
    }),
  ),
  directory(
    'starters',
    'Starters',
    'Scaffoldable applications with multiple routes, distinct from individual page layouts.',
    '/starters/',
    applicationStarters.map(({ name, title }) => ({
      id: name,
      title,
      preview: '/starters/#' + name,
      codeUrl: '/code/starter-' + name + '.json',
      section: 'Applications',
      group: title,
    })),
  ),
  directory(
    'typeui-terminal',
    'TypeUI terminal',
    '101 reference patterns translated into Astro-native quesTUI components and workbenches.',
    '/catalog/typeui-terminal/',
    typeuiEntries,
  ),
  directory(
    'textual',
    'Textual',
    '459 native Astro examples covering Textual apps, widgets, demos, guides, layouts, diagrams, charts, and showcase states.',
    '/catalog/textual/',
    textualWidgets.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/textual/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
  directory(
    'rockaway',
    'Rockaway',
    'All 39 documented components and seven compositions, rebuilt in native Astro using quesTUI styling.',
    '/catalog/rockaway/',
    rockawayRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/rockaway/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
  directory(
    'lip-gloss',
    'Lip Gloss',
    'All 32 pinned Lip Gloss examples, rebuilt in native Astro with the quesTUI theme.',
    '/catalog/lip-gloss/',
    lipGlossRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/lip-gloss/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
  directory(
    'bubble-tea',
    'Bubble Tea',
    'Native Astro previews for 66 pinned Bubble Tea examples, both tutorials, and 35 distinct interaction states.',
    '/catalog/bubble-tea/',
    bubbleTeaRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/bubble-tea/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
  directory(
    'pixel-ui',
    'Pixel UI',
    '123 native Astro studies across twelve documented component families and their pixel foundations.',
    '/catalog/pixel-ui/',
    pixelUiRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/pixel-ui/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
    Object.fromEntries(pixelUiRecipes.map(({ slug }) => [slug, '/catalog-visuals/pixel-ui/' + slug + '.webp'])),
  ),
  directory(
    'opentui',
    'OpenTUI',
    'The 20 OpenTUI components, three inline text patterns, and first-draw diagnostic, adapted in native Astro.',
    '/catalog/opentui/',
    openTuiRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/opentui/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
  directory(
    'textfox',
    'Textfox',
    'A working Textfox-inspired browser workspace with vertical tabs, local history, and find.',
    '/catalog/textfox/',
    textfoxRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/textfox/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
  directory(
    'ratatui',
    'Ratatui',
    'All 13 official built-in widgets, adapted for Astro and Tailwind v4.',
    '/catalog/ratatui/',
    ratatuiRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/ratatui/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
  directory(
    'tuimorphic',
    'Tuimorphic',
    'All 39 documented components, adapted for Astro and Tailwind v4.',
    '/catalog/tuimorphic/',
    tuimorphicRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/tuimorphic/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
  directory(
    'srcl',
    'SRCL',
    'An original terminal workspace and its three reusable patterns, built with Astro and Tailwind v4.',
    '/catalog/srcl/',
    srclRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/srcl/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
  directory(
    'termcn',
    'TermCN',
    'A searchable crosswalk for 179 pinned registry names, 172 examples, and an Astro AI Session Workbench.',
    '/catalog/termcn/',
    termcnRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/termcn/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
  directory(
    'webtui',
    'WebTUI',
    'All 20 core components and seven plugin equivalents, plus two native layout workbenches.',
    '/catalog/webtui/',
    webtuiRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/webtui/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
  directory(
    'promptui',
    'Promptui',
    'Eight native prompt recipes covering confirmation, validation, editable defaults, masking, and selection.',
    '/catalog/promptui/',
    promptuiRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/promptui/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
  directory(
    'tui-rs',
    'tui-rs',
    'Six original tui-rs examples and ten reused Ratatui counterparts.',
    '/catalog/tui-rs/',
    tuiRsRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/tui-rs/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
  directory(
    'chart-gallery',
    'Chart Gallery',
    `44 chart types, one tooltip pattern, and ${chartGalleryRecipes.filter(({ section }) => section === 'Chart variants').length} separate native variants. The full gallery includes 21 existing quesTUI examples.`,
    '/catalog/chart-gallery/',
    chartGalleryRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/chart-gallery/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
  directory(
    'elements',
    'Elements',
    `${elementsRecipes.length} native Astro recipes adapted from TryElements, with individual previews and copyable source.`,
    '/catalog/elements/',
    elementsRecipes.map(({ slug, title, section, source, resource }) => ({
      id: slug,
      title,
      section,
      group: title,
      preview: '/elements/' + slug + '/',
      registryUrl: '/r/' + resource + '.json',
      reference: source,
    })),
  ),
];

const collectionFor = new Map(
  catalogCollections.flatMap((collection) => collection.directories.map((id) => [id, collection])),
);
if (collectionFor.size !== directorySources.length || directorySources.some(({ id }) => !collectionFor.has(id)))
  throw Error('Every UI catalog directory must belong to exactly one collection.');

export const uiDirectories = directorySources.map((directory) => {
  const collection = collectionFor.get(directory.id);
  return { ...directory, collectionId: collection.id, collectionTitle: collection.title };
});

export const uiCollections = catalogCollections.map(({ directories: ids, ...collection }) => {
  const directories = ids.map((id) => uiDirectories.find((directory) => directory.id === id));
  if (directories.some((directory) => !directory)) throw Error('Unknown catalog directory in ' + collection.id);
  return {
    ...collection,
    count: directories.reduce((total, directory) => total + directory.count, 0),
    directoryCount: directories.length,
    directories: directories.map(({ id, title, description, gallery, count, screenshotCount, copyCount }) => ({ id, title, description, gallery, count, screenshotCount, copyCount })),
  };
});

// Cross-type homonyms remain independently classified, but can be compared by name.
export const sharedNames = [
  ...Map.groupBy(
    uiDirectories.flatMap(({ title, sections }) =>
      sections.flatMap(({ families }) =>
        families.flatMap(({ items }) => items.map((item) => ({ ...item, category: title }))),
      ),
    ),
    ({ title }) => nameKey(title),
  ).values(),
]
  .filter((items) => new Set(items.map(({ category }) => category)).size > 1)
  .map((items) => ({ name: items[0].title, items }))
  .sort((a, b) => sorted(a.name, b.name));
