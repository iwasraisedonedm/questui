import { olderStudyRecipes } from '../apps/docs/src/lib/registry-older-studies.mjs';
import { extendedRecipes } from '../apps/docs/src/lib/registry-reference-extended.mjs';
import { elementsRecipes } from '../packages/blocks/src/elements/catalog.mjs';
import { chartGalleryRecipes } from '../packages/blocks/src/chart-gallery/catalog.mjs';
import { tuiRsRecipes } from '../packages/blocks/src/tui-rs/catalog.mjs';
import { promptuiRecipes } from '../packages/blocks/src/promptui/catalog.mjs';
import { webtuiRecipes } from '../packages/blocks/src/webtui/catalog.mjs';
import { termcnRecipes } from '../packages/blocks/src/termcn/catalog.mjs';
import { srclRecipes } from '../packages/blocks/src/srcl/catalog.mjs';
import { tuimorphicRecipes } from '../packages/blocks/src/tuimorphic/catalog.mjs';
import { ratatuiRecipes } from '../packages/blocks/src/ratatui/catalog.mjs';
import { textfoxRecipes } from '../packages/blocks/src/textfox/catalog.mjs';
import { openTuiRecipes } from '../packages/blocks/src/opentui/catalog.mjs';
import { bubbleTeaRecipes } from '../packages/blocks/src/bubble-tea/catalog.mjs';
import { pixelUiRecipes } from '../packages/blocks/src/pixel-ui/catalog.mjs';
import { lipGlossRecipes } from '../packages/blocks/src/lip-gloss/catalog.mjs';
import { rockawayRecipes } from '../packages/blocks/src/rockaway/catalog.mjs';
import { textualWidgets } from '../packages/blocks/src/textual/catalog.mjs';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../apps/docs/dist/', import.meta.url));
const sourcePublic = fileURLToPath(new URL('../apps/docs/public/', import.meta.url));
const readJson = (file) => JSON.parse(readFileSync(join(dist, file), 'utf8'));
const { collections, directories, sharedNames } = readJson('ui-catalog.json');
const requireComplete = process.argv.includes('--require-complete');
const standaloneCategories = new Set(['components', 'primitives', 'animations']);
let standaloneCount = 0;
const byCategory = new Map(directories.map((directory) => [directory.id, directory]));
assert.deepEqual(collections.map(({id})=>id), ['components', 'compositions', 'visuals', 'references']);
const collectionDirectoryIds = collections.flatMap(({id, count, directories: members}) => {
  assert.ok(existsSync(join(dist, 'catalog/collection', id, 'index.html')), 'Missing catalog collection page: ' + id);
  assert.ok(members.length > 0, 'Empty catalog collection: ' + id);
  assert.equal(members.reduce((total, directory) => total + directory.count, 0), count);
  return members.map(({id: directoryId}) => directoryId);
});
assert.deepEqual(collectionDirectoryIds.toSorted(), [...byCategory.keys()].toSorted());
assert.deepEqual(
  [...byCategory.keys()],
  ['components', 'primitives', 'blocks', 'illustrations', 'pages', 'animations', 'widgets', 'diagrams', 'starters', 'typeui-terminal', 'textual', 'rockaway', 'lip-gloss', 'bubble-tea', 'pixel-ui', 'opentui', 'textfox', 'ratatui', 'tuimorphic', 'srcl', 'termcn', 'webtui', 'promptui', 'tui-rs', 'chart-gallery', 'elements'],
);
const items = ({ sections }) => sections.flatMap(({ families }) => families.flatMap((family) => family.items));
const ids = (...categories) => categories.flatMap((category) => items(byCategory.get(category)).map(({ id }) => id));
const registry = readJson('r/registry.json');
const equalIds = (actual, expected) => assert.deepEqual(actual.toSorted(), expected.toSorted());
equalIds(
  ids('components', 'primitives', 'animations'),
  readJson('component-catalog.json').components.map(({ slug }) => slug),
);
equalIds(
  ids('blocks'),
  readJson('block-catalog.json').blocks.map(({ name }) => name),
);
equalIds(
  ids('pages'),
  readJson('page-catalog.json').pages.flatMap(({ variants }) =>
    variants.map(({ kind, variant }) => `${kind}/${variant}`),
  ),
);
equalIds(
  ids('widgets', 'diagrams'),
  registry.items.filter(({ name }) => name.startsWith('widget-')).map(({ name }) => name),
);
equalIds(
  ids('starters'),
  readJson('starter-catalog.json').starters.map(({ name }) => name),
);

const terminal = items(byCategory.get('typeui-terminal'));
assert.equal(terminal.length, 101);
assert.equal(new Set(terminal.map(({reference}) => reference)).size, 101);
for (const {id, reference, registryUrl, screenshot} of terminal) {
  assert.equal(reference, 'https://www.typeui.sh/terminal-ui/' + id + '?theme=monochrome');
  assert.ok(screenshot, 'Missing terminal specimen: ' + id);
  const { files } = readJson(registryUrl.slice(1));
  assert.ok(files.some(({ target, content }) => target.endsWith('.astro') && content.trim()), id);
}

const textual = items(byCategory.get('textual'));
assert.equal(textual.length, 459);
assert.equal(textualWidgets.filter(({ section }) => section === 'Reference diagrams').length, 59);
assert.equal(textualWidgets.filter(({ section }) => section === 'Reference showcases').length, 15);
assert.equal(textualWidgets.filter(({ section }) => section === 'Guide examples').length, 103);
assert.equal(textualWidgets.filter(({ section }) => section === 'Gallery examples').length, 10);
assert.equal(textualWidgets.filter(({ section }) => section === 'Tutorial examples').length, 9);
assert.equal(textualWidgets.filter(({ section }) => section === 'How-to examples').length, 27);
assert.equal(textualWidgets.filter(({ section }) => section === 'Layout and style examples').length, 101);
assert.equal(textualWidgets.filter(({ section }) => section === 'Built-in demonstration').length, 4);
assert.equal(textualWidgets.filter(({ section }) => section === 'Widget examples').length, 79);
assert.equal(textualWidgets.filter(({ slug }) => slug.startsWith('app-')).length, 15);
assert.equal(new Set(textual.map(({ reference }) => reference)).size, 459);
equalIds(textual.map(({ id }) => id), textualWidgets.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('textual-')).map(({ name }) => name), textualWidgets.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of textual) {
  const recipe = textualWidgets.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/textual/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/textual/' + id + '/');
  assert.ok(manifest.registryDependencies.includes('@questui/theme'), id);
  assert.ok(manifest.files.some(({ target, content }) => target === 'src/components/tui/textual/' + id + '.astro' && content.trim()), id);
}

const rockaway = items(byCategory.get('rockaway'));
assert.equal(rockaway.length, 46);
assert.equal(rockawayRecipes.filter(({ section }) => section === 'Compositions').length, 7);
equalIds(rockaway.map(({ id }) => id), rockawayRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('rockaway-')).map(({ name }) => name), rockawayRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of rockaway) {
  const recipe = rockawayRecipes.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/rockaway/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/rockaway/' + id + '/');
  assert.ok(manifest.files.some(({ target, content }) => target === 'src/components/tui/rockaway/' + id + '.astro' && content.trim()), id);
}
const lipGloss = items(byCategory.get('lip-gloss'));
assert.equal(lipGloss.length, 32);
assert.equal(new Set(lipGlossRecipes.map(({ source }) => source)).size, 32);
equalIds(lipGloss.map(({ id }) => id), lipGlossRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('lip-gloss-')).map(({ name }) => name), lipGlossRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of lipGloss) {
  const recipe = lipGlossRecipes.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/lip-gloss/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/lip-gloss/' + id + '/');
  assert.ok(manifest.files.some(({ target, content }) => target === 'src/components/tui/lip-gloss/' + id + '.astro' && content.trim()), id);
}
const bubbleTea = items(byCategory.get('bubble-tea'));
assert.equal(bubbleTea.length, 102);
assert.equal(bubbleTeaRecipes.filter(({ source }) => source.includes('/examples/') && !source.includes('#L')).length, 66);
assert.equal(bubbleTeaRecipes.filter(({ source }) => source.includes('#L')).length, 35);
assert.equal(bubbleTeaRecipes.filter(({ source }) => source.includes('/tutorials/')).length, 1);
assert.equal(new Set(bubbleTeaRecipes.map(({ source }) => source)).size, 102);
equalIds(bubbleTea.map(({ id }) => id), bubbleTeaRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('bubble-tea-')).map(({ name }) => name), bubbleTeaRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of bubbleTea) {
  const recipe = bubbleTeaRecipes.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/bubble-tea/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/bubble-tea/' + id + '/');
  assert.ok(manifest.files.some(({ target, content }) => target === 'src/components/tui/bubble-tea/' + id + '.astro' && content.trim()), id);
}

const pixelUi = items(byCategory.get('pixel-ui'));
assert.equal(pixelUi.length, pixelUiRecipes.length);
assert.equal(new Set(pixelUiRecipes.map(({ section }) => section)).size, 13);
assert.equal(new Set(pixelUiRecipes.map(({ source }) => source)).size, pixelUiRecipes.length);
equalIds(pixelUi.map(({ id }) => id), pixelUiRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('pixel-ui-')).map(({ name }) => name), pixelUiRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of pixelUi) {
  assert.equal(reference, pixelUiRecipes.find(({ slug }) => slug === id)?.source);
  assert.equal(screenshot, '/catalog-visuals/pixel-ui/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/pixel-ui/' + id + '/');
  assert.equal(manifest.files[0]?.target, 'src/components/tui/pixel-ui/' + id + '.astro');
  assert.ok(manifest.files.some(({ target })=>target.endsWith('/PixelUiStudy.astro')), id);
  assert.deepEqual(manifest.registryDependencies, ['@questui/theme']);
}
const openTui = items(byCategory.get('opentui'));
assert.equal(openTui.length, 24);
assert.equal(new Set(openTuiRecipes.map(({ source }) => source)).size, 22);
equalIds(openTui.map(({ id }) => id), openTuiRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('opentui-')).map(({ name }) => name), openTuiRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of openTui) {
  const recipe = openTuiRecipes.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/opentui/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/opentui/' + id + '/');
  assert.ok(manifest.files.some(({ target, content }) => target === 'src/components/tui/opentui/' + id + '.astro' && content.trim()), id);
}
const textfox = items(byCategory.get('textfox'));
assert.equal(textfox.length, 1);
assert.equal(new Set(textfoxRecipes.map(({ source }) => source)).size, 1);
equalIds(textfox.map(({ id }) => id), textfoxRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('textfox-')).map(({ name }) => name), textfoxRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of textfox) {
  const recipe = textfoxRecipes.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/textfox/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/textfox/' + id + '/');
  assert.ok(manifest.files.some(({ target, content }) => target === 'src/components/tui/textfox/' + id + '.astro' && content.trim()), id);
}
const ratatui = items(byCategory.get('ratatui'));
assert.equal(ratatui.length, 13);
assert.equal(new Set(ratatuiRecipes.map(({ source }) => source)).size, 13);
equalIds(ratatui.map(({ id }) => id), ratatuiRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('ratatui-')).map(({ name }) => name), ratatuiRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of ratatui) {
  const recipe = ratatuiRecipes.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/ratatui/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/ratatui/' + id + '/');
  assert.ok(manifest.files.some(({ target, content }) => target === 'src/components/tui/ratatui/' + id + '.astro' && content.trim()), id);
}
const tuimorphic = items(byCategory.get('tuimorphic'));
assert.equal(tuimorphic.length, 39);
assert.equal(new Set(tuimorphicRecipes.map(({ source }) => source)).size, 39);
equalIds(tuimorphic.map(({ id }) => id), tuimorphicRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('tuimorphic-')).map(({ name }) => name), tuimorphicRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of tuimorphic) {
  const recipe = tuimorphicRecipes.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/tuimorphic/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/tuimorphic/' + id + '/');
  assert.ok(manifest.files.some(({ target, content }) => target === 'src/components/tui/tuimorphic/' + id + '.astro' && content.trim()), id);
}
const srcl = items(byCategory.get('srcl'));
assert.equal(srcl.length, 4);
assert.equal(new Set(srclRecipes.map(({ source }) => source)).size, 4);
equalIds(srcl.map(({ id }) => id), srclRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('srcl-')).map(({ name }) => name), srclRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of srcl) {
  const recipe = srclRecipes.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/srcl/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/srcl/' + id + '/');
  assert.ok(manifest.files.some(({ target, content }) => target === 'src/components/tui/srcl/' + id + '.astro' && content.trim()), id);
}
const termcn = items(byCategory.get('termcn'));
assert.equal(termcn.length, 228);
assert.equal(new Set(termcnRecipes.map(({ source }) => source)).size, 228);
equalIds(termcn.map(({ id }) => id), termcnRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('termcn-')).map(({ name }) => name), termcnRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of termcn) {
  const recipe = termcnRecipes.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/termcn/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/termcn/' + id + '/');
  assert.ok(manifest.files.some(({ target, content }) => target === 'src/components/tui/termcn/' + id + '.astro' && content.trim()), id);
}
const webtui = items(byCategory.get('webtui'));
assert.equal(webtui.length, 9);
assert.equal(new Set(webtuiRecipes.map(({ source }) => source)).size, 9);
equalIds(webtui.map(({ id }) => id), webtuiRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('webtui-')).map(({ name }) => name), webtuiRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of webtui) {
  const recipe = webtuiRecipes.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/webtui/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/webtui/' + id + '/');
  assert.ok(manifest.files.some(({ target, content }) => target === 'src/components/tui/webtui/' + id + '.astro' && content.trim()), id);
}
const promptui = items(byCategory.get('promptui'));
assert.equal(promptui.length, 8);
assert.equal(new Set(promptuiRecipes.map(({ source }) => source)).size, 8);
equalIds(promptui.map(({ id }) => id), promptuiRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('promptui-')).map(({ name }) => name), promptuiRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of promptui) {
  const recipe = promptuiRecipes.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/promptui/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/promptui/' + id + '/');
  assert.ok(manifest.files.some(({ target, content }) => target === 'src/components/tui/promptui/' + id + '.astro' && content.trim()), id);
}
const tuiRs = items(byCategory.get('tui-rs'));
assert.equal(tuiRs.length, 6);
assert.equal(new Set(tuiRsRecipes.map(({ source }) => source)).size, 6);
equalIds(tuiRs.map(({ id }) => id), tuiRsRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('tui-rs-')).map(({ name }) => name), tuiRsRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of tuiRs) {
  const recipe = tuiRsRecipes.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/tui-rs/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/tui-rs/' + id + '/');
  assert.ok(manifest.files.some(({ target, content }) => target === 'src/components/tui/tui-rs/' + id + '.astro' && content.trim()), id);
}
const chartGallery = items(byCategory.get('chart-gallery'));
assert.equal(chartGallery.length, 355);
assert.equal(new Set(chartGalleryRecipes.map(({ source }) => source)).size, 355);
equalIds(chartGallery.map(({ id }) => id), chartGalleryRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('chart-gallery-')).map(({ name }) => name), chartGalleryRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of chartGallery) {
  const recipe = chartGalleryRecipes.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/chart-gallery/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/chart-gallery/' + id + '/');
  assert.ok(manifest.files.some(({ target, content }) => target === 'src/components/tui/chart-gallery/' + id + '.astro' && content.trim()), id);
}
const elements = items(byCategory.get('elements'));
assert.equal(elements.length, 367);
assert.equal(new Set(elementsRecipes.map(({ source }) => source)).size, 367);
equalIds(elements.map(({ id }) => id), elementsRecipes.map(({ slug }) => slug));
equalIds(registry.items.filter(({ name }) => name.startsWith('elements-')).map(({ name }) => name), elementsRecipes.map(({ resource }) => resource));
for (const { id, reference, registryUrl, screenshot } of elements) {
  const recipe = elementsRecipes.find(({ slug }) => slug === id);
  assert.equal(reference, recipe.source);
  assert.equal(screenshot, '/catalog-visuals/elements/' + id + '.webp');
  const manifest = readJson(registryUrl.slice(1));
  assert.equal(manifest.meta.docsUrl, '/elements/' + id + '/');
  const source = manifest.files.filter(({ target }) => target.endsWith('.astro'));
  assert.equal(source.length, 1, id);
  assert.equal(source[0].target, 'src/components/tui/elements/' + id + '.astro', id);
  assert.ok(source[0].content.trim(), id);
}

const htmlCache = new Map();
const local = (url) => {
  assert.match(url, /^\/(?!\/)/);
  const { pathname, hash } = new URL(url, 'https://catalog.invalid/');
  const path = join(dist, pathname, pathname.endsWith('/') ? 'index.html' : '');
  assert.ok(existsSync(path), 'Missing built file: ' + url);
  if (hash) {
    if (!htmlCache.has(path)) {
      htmlCache.set(
        path,
        new Set([...readFileSync(path, 'utf8').matchAll(/\bid="([^"]+)"/g)].map((match) => match[1])),
      );
    }
    assert.ok(htmlCache.get(path).has(decodeURIComponent(hash.slice(1))), 'Missing preview anchor: ' + url);
  }
};
const termcnCoverage = readJson('termcn/coverage.json');
assert.equal(termcnCoverage.registry.length,179);
assert.equal(termcnCoverage.registry.filter(({registry})=>registry).length,179);
assert.equal(termcnCoverage.registry.filter(({ screenshot }) => screenshot).length,179);
assert.equal(termcnCoverage.examples.length,172);
const themeRecipes = termcnRecipes.filter(({ section }) => section === 'Theme palettes');
assert.equal(themeRecipes.length,42);
for (const { slug, resource } of themeRecipes) {
  const row = termcnCoverage.registry.find(({ id }) => id === slug);
  assert.equal(row?.preview, '/termcn/' + slug + '/');
  assert.equal(row?.registry, '/r/' + resource + '.json');
  assert.equal(row?.screenshot, '/catalog-visuals/termcn/' + slug + '.webp');
}
const termcnFeedback = termcnRecipes.filter(({ section }) => section === 'Feedback examples');
assert.equal(termcnFeedback.length,9);
for (const { slug, resource } of termcnFeedback) {
  const example = termcnCoverage.examples.find(({ id }) => id === slug);
  assert.equal(example?.preview, '/termcn/' + slug + '/');
  assert.equal(example?.registry, '/r/' + resource + '.json');
  assert.equal(example?.screenshot, '/catalog-visuals/termcn/' + slug + '.webp');
}
const completedExamples = termcnRecipes.filter(({ section }) => ['Style examples','Dither chart examples','Control examples'].includes(section));
assert.equal(completedExamples.length,148);
assert.equal(termcnCoverage.examples.filter(({ registry, screenshot }) => registry && screenshot).length,172);
for (const {slug,resource} of completedExamples) {
  const example = termcnCoverage.examples.find(({id}) => id === slug);
  assert.equal(example?.preview, '/termcn/' + slug + '/');
  assert.equal(example?.registry, '/r/' + resource + '.json');
  assert.equal(example?.screenshot, '/catalog-visuals/termcn/' + slug + '.webp');
}
const termcnGradients = termcnRecipes.filter(({ section }) => section === 'Visual examples');
assert.equal(termcnGradients.length, 13);
for (const { slug, resource } of termcnGradients) {
  const example = termcnCoverage.examples.find(entry => entry.id === slug);
  assert.equal(example?.preview, '/termcn/' + slug + '/');
  assert.equal(example?.registry, '/r/' + resource + '.json');
  assert.equal(example?.screenshot, '/catalog-visuals/termcn/' + slug + '.webp');
}

assert.equal(new Set(termcnCoverage.registry.map(({id})=>id)).size,179);
assert.equal(new Set(termcnCoverage.examples.map(({id})=>id)).size,172);
for (const field of ['preview', 'registry', 'screenshot']) {
  assert.equal(new Set(termcnCoverage.examples.map(row => row[field])).size, 172);
}
assert.equal(termcnCoverage.registry.reduce((n,{engines})=>n+engines.length,0),344);
assert.equal(termcnCoverage.examples.reduce((n,{engines})=>n+engines.length,0),342);
for (const {preview,registry:install,screenshot} of [...termcnCoverage.registry,...termcnCoverage.examples]) {
  local(preview);
  if (install) local(install);
  if (screenshot) local(screenshot);
}
const webtuiCoverage = readJson('webtui-coverage.json');
assert.equal(webtuiCoverage.components.length, 20);
assert.equal(new Set(webtuiCoverage.components.map(({id})=>id)).size,20);
equalIds(webtuiCoverage.patterns.map(({id})=>id), webtuiRecipes.map(({slug})=>slug));
assert.equal(webtuiCoverage.exclusions.length,0);
assert.equal(webtuiCoverage.plugins.length,7);
assert.ok(webtuiCoverage.plugins.every(({recipe, registry, screenshot})=>registry&&screenshot&&webtuiRecipes.some(({slug})=>slug===recipe)));
for (const {preview, registry:install, screenshot} of [...webtuiCoverage.components, ...webtuiCoverage.patterns]) {
  local(preview);
  local(install);
  local(screenshot);
}
const tuiRsCoverage = readJson('tui-rs-coverage.json');
assert.equal(tuiRsCoverage.patterns.length,6);
assert.equal(tuiRsCoverage.counterparts.length,10);
equalIds(tuiRsCoverage.patterns.map(({id})=>id),tuiRsRecipes.map(({slug})=>slug));
assert.equal(new Set(tuiRsCoverage.counterparts.map(({id})=>id)).size,10);
for (const {preview,registry:install,screenshot} of [...tuiRsCoverage.patterns,...tuiRsCoverage.counterparts]) {
  local(preview);
  local(install);
  local(screenshot);
}
const nativeCharts=readJson('chart-gallery-coverage.json');
assert.equal(nativeCharts.groups.length,45);
assert.equal(nativeCharts.variants.length,331);

const comparisonVariants = nativeCharts.variants.filter(({ slug }) => /^(beeswarm|dumbbell|waterfall)-/.test(slug));
equalIds(comparisonVariants.map(({ slug }) => slug), [
  'beeswarm-default', 'beeswarm-series', 'beeswarm-vertical', 'beeswarm-loading',
  'dumbbell-default', 'dumbbell-legend', 'dumbbell-vertical', 'dumbbell-loading',
  'waterfall-default', 'waterfall-subtotals', 'waterfall-cash-flow', 'waterfall-loading',
]);
assert.equal(nativeCharts.variants.filter(({ slug }) => slug.startsWith('scatter-')).length,6);
assert.equal(nativeCharts.variants.filter(({ slug }) => slug.startsWith('uncertainty-')).length,5);
assert.equal(nativeCharts.variants.filter(({ slug }) => slug.startsWith('candlestick-')).length,6);
assert.equal(nativeCharts.variants.filter(({ slug }) => slug.startsWith('ring-')).length,6);
assert.equal(nativeCharts.variants.filter(({ slug }) => slug.startsWith('treemap-')).length,4);
assert.equal(nativeCharts.variants.filter(({slug}) => slug.startsWith('radar-')).length,9);
assert.equal(nativeCharts.variants.filter(({ slug }) => slug.startsWith('sunburst-')).length,6);
for (const [prefix, expected] of [['gantt-',4],['violin-',4],['box-plot-',4],['heatmap-',11],['sparkline-',15],['pie-',14],['gauge-',21],['funnel-',11],['composed-',11],['live-line-',9],['radial-',11],['tree-',4],['sankey-',9],['tooltip-',11],['choropleth-',9]]) {
  assert.equal(nativeCharts.variants.filter(({ slug }) => slug.startsWith(prefix)).length, expected, prefix);
}
const chartExampleIds = new Set(nativeCharts.groups.flatMap(({examples})=>examples));
equalIds(nativeCharts.variants.map(({slug})=>slug),[...chartExampleIds]);
for (const variant of nativeCharts.variants) {
  assert.ok(chartExampleIds.has(variant.slug),variant.slug);
  local(variant.preview);local(variant.registry);local(variant.screenshot);
}
assert.equal(nativeCharts.groups.filter(({kind})=>kind==='native').length,24);
assert.equal(new Set(nativeCharts.groups.flatMap(({examples})=>examples)).size,331);
assert.equal(nativeCharts.groups.map(({examples})=>examples.length).reduce((a,b)=>a+b,0),331);
for (const {preview,registry:install,screenshot} of nativeCharts.groups) {
  local(preview);
  local(install);
  local(screenshot);
}
const cloudSymbols = elementsRecipes.filter(({ section }) => section === 'Cloud service symbols');
assert.equal(cloudSymbols.length,47);
assert.ok(cloudSymbols.every(({ slug, refs }) => slug.startsWith('aws-') && refs.length === 1 && refs[0] === slug));
const elementsCoverage = readJson('elements-coverage.json');
assert.equal(elementsCoverage.items.length, 360);
assert.equal(new Set(elementsCoverage.items.map(({ id }) => id)).size, 360);
assert.equal(elementsCoverage.items.filter(({ recipe }) => recipe).length, 349);
equalIds(elementsCoverage.recipes.map(({ slug }) => slug), elementsRecipes.map(({ slug }) => slug));
for (const { preview, registry: install, screenshot } of elementsCoverage.recipes) {
  local(preview); local(install); local(screenshot);
}
const referenceStudies = readJson('reference-variants.json').families.flatMap(({ variants }) => variants);
for (const { id, name } of extendedRecipes) {
  const study = referenceStudies.find(row => row.id === id);
  assert.equal(study?.install, '/r/' + name + '.json', id);
  local(study.preview); local(study.screenshot); local(study.install);
  const manifest = readJson(study.install.slice(1));
  assert.equal(manifest.meta.docsUrl, study.preview, id);
  assert.ok(manifest.files.length >= 2 && manifest.files[0].content.trim(), id);
}
const olderPatterns = readJson('reference-patterns.json').patterns;
assert.equal(olderStudyRecipes.length,596);
assert.equal(olderPatterns.filter(({resource})=>resource).length,596);
for (const {id,name} of olderStudyRecipes) {
  const study = olderPatterns.find(row=>row.id === id);
  assert.equal(study?.resource?.registry,'/r/'+name+'.json',id);
  assert.equal(study?.resource?.screenshot,'/catalog-visuals/reference-production/'+id+'.webp',id);
  local(study.resource.registry); local(study.resource.screenshot);
  const manifest=readJson(study.resource.registry.slice(1));
  assert.equal(manifest.meta.docsUrl,'/reference-patterns/#'+id,id);
  assert.ok(manifest.files.length>=2,id);
  assert.ok(manifest.files[0].content.trim(),id);
}
const entries = new Map();
const screenshots = new Set();
const key = (name) =>
  name
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '');
const crossType = new Map();
for (const dir of directories) {
  local('/catalog/' + dir.id + '/');
  const categoryHtml = readFileSync(join(dist, 'catalog', dir.id, 'index.html'), 'utf8');
  local(dir.gallery);
  const records = items(dir);
  assert.equal(records.length, dir.count);
  if ('screenshotCount' in dir) assert.equal(records.filter(({screenshot})=>screenshot).length,dir.screenshotCount);
  if ('copyCount' in dir) assert.equal(records.filter(({registryUrl,codeUrl})=>registryUrl||codeUrl).length,dir.copyCount);
  assert.equal(new Set(records.map(({ id }) => id)).size, records.length);
  const placement = new Map();
  for (const { families } of dir.sections) {
    for (const family of families) {
      for (const item of family.items) {
        const name = key(item.title);
        if (placement.has(name)) assert.equal(placement.get(name), family, 'Same-name variants split across families');
        placement.set(name, family);
      }
    }
  }
  for (const item of records) {
    local(item.preview);
    if (requireComplete) {
      assert.ok(item.screenshot, 'Missing catalog screenshot: ' + dir.id + '/' + item.id);
      assert.ok(item.registryUrl || item.codeUrl, 'Missing copyable code: ' + dir.id + '/' + item.id);
      assert.ok(categoryHtml.includes('data-registry="' + (item.codeUrl ?? item.registryUrl) + '"'),
        'Missing catalog copy control: ' + dir.id + '/' + item.id);
    }
    if (item.registryUrl) {
      local(item.registryUrl);
      if (requireComplete && standaloneCategories.has(dir.id)) {
        const resource = readJson(item.registryUrl.slice(1));
        assert.deepEqual(resource.registryDependencies, ['@questui/theme'], item.registryUrl);
        assert.equal(resource.files.length, 1, 'Expected one standalone Astro source: ' + item.registryUrl);
        const [file] = resource.files;
        assert.ok(file.target.endsWith('.astro') && file.content.trim(), 'Missing Astro source: ' + item.registryUrl);
        assert.doesNotMatch(file.content, /(?:from\s*|import\s*(?:\(\s*)?)['"](?:\.|@questui\/)/,
          'Unexpected local import in standalone component: ' + item.registryUrl);
        standaloneCount += 1;
      }
    }
    if (item.codeUrl) {
      local(item.codeUrl);
      const resource = readJson(item.codeUrl.slice(1));
      assert.ok(resource.files.length > 0, 'Missing project files: ' + item.codeUrl);
      assert.ok(categoryHtml.includes('data-registry="' + item.codeUrl + '"'), 'Missing copy control: ' + item.codeUrl);
      if (resource.extends) local(resource.extends);
    }
    if (item.screenshot) {
      local(item.screenshot);
      assert.ok(item.screenshot.startsWith('/catalog-visuals/' + dir.id + '/'), 'Wrong screenshot category');
      assert.ok(!screenshots.has(item.screenshot), 'Reused screenshot: ' + item.screenshot);
      screenshots.add(item.screenshot);
      const image = readFileSync(join(dist, item.screenshot));
      assert.equal(image.subarray(0, 4).toString(), 'RIFF');
      assert.equal(image.subarray(8, 12).toString(), 'WEBP');
      assert.equal(image.readUInt32LE(4) + 8, image.length);
      if (requireComplete) {
        const trackedAsset = join(sourcePublic, item.screenshot);
        assert.ok(existsSync(trackedAsset), 'Screenshot must live in the repo: ' + item.screenshot);
        assert.ok(image.equals(readFileSync(trackedAsset)), 'Built screenshot differs from repo: ' + item.screenshot);
      }
      assert.ok(categoryHtml.includes('href="' + item.screenshot + '"'), 'Missing visible screenshot link');
    }
    const identity = dir.title + '/' + item.id;
    entries.set(identity, item);
    const name = key(item.title);
    if (!crossType.has(name)) crossType.set(name, new Set());
    crossType.get(name).add(dir.title);
  }
}
equalIds(
  sharedNames.map(({ name }) => key(name)),
  [...crossType].filter(([, types]) => types.size > 1).map(([name]) => name),
);
for (const group of sharedNames) {
  for (const item of group.items) {
    assert.equal(entries.get(item.category + '/' + item.id)?.preview, item.preview);
  }
}
if (requireComplete) {
  assert.equal(standaloneCount, ids('components', 'primitives', 'animations').length);
  console.log(`${standaloneCount} one-file Astro exports with only the shared theme.`);
}
console.log(
  `UI catalog verified: ${entries.size} entries across ${directories.length} categories; ${sharedNames.length} cross-category name groups; ${screenshots.size} screenshot links.`,
);
