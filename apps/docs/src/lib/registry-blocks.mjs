import { tuileWidgetBlocks } from '../../../../packages/blocks/src/tuile-recipes/catalog.mjs';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { blocks } from '../../../../packages/blocks/src/catalog.mjs';
import { emitRegistryModules } from './registry-dependencies.mjs';

const kinds = new Set([
  'Nav',
  'Queue',
  'Records',
  'Measure',
  'History',
  'Facts',
  'Checklist',
  'Changes',
  'Transfers',
  'Draft',
  'EditorialProfile',
  'EditorialWork',
  'EditorialActivity',
  'EditorialColophon',
  'LinedHero',
  'LinedPartners',
  'LinedSocial',
  'LinedMetrics',
  'LinedTeam',
  'LinedTestimonials',
  'LinedJournal',
  'LinedRecovery',
  'LinedSignIn',
  'PlatformBoard',
  'PlatformCalendar',
  'PlatformCommerce',
  'PlatformComparison',
  'PlatformConversation',
  'PlatformForm',
  'PlatformGrid',
  'PlatformHelp',
  'PlatformInspector',
  'PlatformOrder',
  'PlatformPricing',
  'PlatformProfile',
  'PlatformRoadmap',
  'PlatformShell',
  'PlatformSignals',
  'PlatformTopology',
  'PlatformAccess',
  'PlatformAction',
  'PlatformProduct',
  'PlatformState',
  'PlatformUpload',
  'RepositoryWorkbench',
  'RunLogWorkbench',
  'AgentRunWorkbench',
  'ReleaseWorkbench',
  'DocsWorkbench',
  'AccessAuditWorkbench',
  'CommandWorkbench',
  'TuileOperationsConsole',
  'TuileComposerDesk',
  'TuileMonitorDesk',
  'StudioLead',
  'StudioDirectory',
  'StudioNavigation',
  'StudioForms',
  'StudioDesk',
  'StudioSignals',
  'StudioCommerce',
  'StudioData',
  'ReadoutAnalytics',
  'ReadoutOperations',
  'ReadoutPublishing',
  'JourneyBlock',
  'AriaWorkspace',
  'FieldConsole',
  'OperatorConsole',
  'ChartSignalStudy',
  'TerminalTemplate',
  'InstrumentDesk',
  'InstrumentLanding',
  'TerminalIllustration',
]);
const tuileRecipeKinds = new Set(tuileWidgetBlocks.map(({ kind }) => kind));
const install = 'src/components/tui/blocks/';
const source = 'packages/blocks/src/';
const imports = /^import (\w+) from ['"](?:\.\.\/){2,3}ui\/src\/components\/(\w+)\.astro['"];?$/gm;

export { blocks };
export function blockDescriptor(block) {
  return {
    name: block.name,
    type: 'registry:block',
    title: block.title,
    description: block.description,
    categories: [block.category],
    registryDependencies: ['@questui/theme'],
    files: [
      {
        path: 'packages/blocks/generated/' + block.slug + '.astro',
        type: 'registry:file',
        target: install + block.slug + '.astro',
      },
    ],
  };
}

/** @param {string} root @param {typeof blocks[number]} block @param {Map<string,string>} names */
export async function emitBlockFiles(root, block, names) {
  if (!(kinds.has(block.kind) || tuileRecipeKinds.has(block.kind)) || !/^[-a-z0-9]+$/.test(block.slug))
    throw Error('Invalid canonical block');
  const read = (path) => readFile(resolve(root, source, path), 'utf8');
  const patternDir =
    block.kind === 'TerminalIllustration' ? 'illustrations/' : tuileRecipeKinds.has(block.kind) ? 'tuile-recipes/' : '';
  const pattern = await read(patternDir + block.kind + '.astro');
  const remapped = new Map();
  const files = new Map();
  const push = (file) => {
    if (files.has(file.target) && files.get(file.target).content !== file.content)
      throw Error('Conflicting block install target');
    files.set(file.target, file);
  };
  push({
    ...blockDescriptor(block).files[0],
    content: [
      '---',
      "import type { ComponentProps } from 'astro/types';",
      "import Pattern from './" + block.kind + ".astro';",
      "type Props = Omit<ComponentProps<typeof Pattern>, 'title' | 'description'" +
        ('preset' in block ? " | 'preset'" : '') +
        '> & { title?:string; description?:string };',
      'const {title=' +
        JSON.stringify(block.title) +
        ',description=' +
        JSON.stringify(block.description) +
        ',...values}=Astro.props;',
      ...('scene' in block ? ['const scene = values.scene ?? (' + JSON.stringify(block.scene) + ' as const);'] : []),
      '---',
      '<Pattern {title} {description}' +
        (block.layout ? ' layout=' + JSON.stringify(block.layout) : '') +
        ('preset' in block && block.preset ? ' preset=' + JSON.stringify(block.preset) : '') +
        ('scene' in block ? ' {...values} {scene} />' : ' {...values} />'),
      '',
    ].join('\n'),
  });
  for (const [, binding, component] of pattern.matchAll(imports)) {
    const slug = names.get(component);
    if (!slug || binding !== component) throw Error('Unknown block primitive ' + component);
    remapped.set(component, slug);
    for (const file of await emitRegistryModules(root, component, names)) push(file);
  }
  if (!remapped.size) throw Error('Block must use at least one existing primitive');
  push({
    path: source + patternDir + block.kind + '.astro',
    type: 'registry:file',
    target: install + block.kind + '.astro',
    content: pattern.replace(
      imports,
      (_all, binding, component) => 'import ' + binding + " from '../" + remapped.get(component) + ".astro';",
    ),
  });
  for (const helper of [
    'BlockFrame.astro',
    'TerminalShellSession.astro',
    'WorkbenchFrame.astro',
    'StudioFrame.astro',
    'workbench-links.ts',
    'tuile-glyphs.mjs',
    'TuileTokenStrip.astro',
    'field-console-types.ts',
    'operator-console-types.ts',
    'illustration-scene.ts',
  ]) {
    if (pattern.includes("from './" + helper + "'")) {
      push({
        path: source + patternDir + helper,
        type: 'registry:file',
        target: install + helper,
        content: await read(patternDir + helper),
      });
    }
  }
  return [...files.values()];
}
