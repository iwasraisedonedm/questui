import { registryComponents } from './registry-components';

export const gridColumns = [
  { key: 'service', label: 'Service', editor: { type: 'text', required: true, maxLength: 32 } },
  {
    key: 'replicas',
    label: 'Replicas',
    type: 'number',
    editor: { type: 'number', min: 1, max: 20, step: 1, required: true },
  },
] as const;
export const gridRows = [
  { id: 'gateway', cells: { service: 'API gateway', replicas: 4 } },
  { id: 'queue', cells: { service: 'Worker queue', replicas: 3 } },
  { id: 'cache', cells: { service: 'Cache', replicas: 2 } },
];
export const tabs = [
  { id: 'summary', label: 'Summary', content: 'The fixture is ready.' },
  { id: 'notes', label: 'Notes', content: 'No live connections.' },
  { id: 'archive', label: 'Archive', content: '', disabled: true },
];
export const paletteCommands = [
  {
    label: 'Jump to specimen notes',
    href: '#command-notes',
    description: 'Focus the notes below the palette.',
    keywords: 'documentation help',
  },
  {
    label: 'Jump to sample input',
    href: '#command-input',
    description: 'Focus a field without changing its value.',
    keywords: 'edit field',
  },
  { label: 'Send a request', href: '#', description: 'This fixture has no connected service.', disabled: true },
];
const json = (data: unknown) => JSON.stringify(data, null, 2);

export const playgroundExamples = {
  'data-grid': {
    label: 'DataGrid',
    description:
      'Sort or filter the fixture, edit a replica count, and try saving an invalid value. Changes affect only this preview.',
    markup: `<DataGrid label="Replica settings" columns={${json(gridColumns)}} rows={${json(gridRows)}} />`,
  },
  'command-palette': {
    label: 'CommandPalette',
    description:
      'Press Ctrl+K or ⌘+K away from an editing field, search for a task, then press Enter. Escape closes and returns to the opener.',
    markup: `<CommandPalette hotkey commands={${json(paletteCommands)}} />
<p id="command-notes" tabindex="-1">Keyboard navigation stays in this specimen.</p>
<label for="command-input">Sample input</label>
<input id="command-input" />`,
  },
  input: {
    label: 'Input',
    description: 'Compare an editable field, a read-only value, and an invalid state with a visible explanation.',
    markup: `<label for="endpoint">Endpoint</label>
<Input id="endpoint" size="sm" placeholder="api.example.test" />
<label for="region">Read-only region</label>
<Input id="region" size="sm" value="us-west" readonly />
<label for="identifier">Invalid identifier</label>
<Input id="identifier" size="sm" value="?" aria-invalid="true" aria-describedby="identifier-error" />
<p id="identifier-error">Use letters, digits, or hyphens.</p>`,
  },
  tabs: {
    label: 'Tabs',
    description: 'Switch between panels with the arrow keys or pointer. The disabled tab is skipped.',
    markup: `<Tabs label="Service details" tabs={${json(tabs)}} />`,
  },
  button: {
    label: 'Button',
    description:
      'Compare primary, secondary, and disabled controls. Use Tab to see focus or hold Space to see active feedback.',
    markup: `<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button disabled>Disabled</Button>`,
  },
} as const;

export type PlaygroundSlug = keyof typeof playgroundExamples;
export const playgroundSlugs = Object.keys(playgroundExamples) as PlaygroundSlug[];
export function playgroundExample(slug: PlaygroundSlug) {
  const entry = registryComponents.find((component) => component.name === slug);
  if (!entry) throw new Error(`Playground component is missing from the registry: ${slug}`);
  return { ...playgroundExamples[slug], exportName: entry.exportName, slug };
}
