export const fieldBlocks = [
  {
    slug: 'field-reference-console',
    category: 'Field consoles',
    title: 'Reference console',
    description: 'A browsable guide with a central specimen, grouped navigation and a local reading outline.',
    kind: 'FieldConsole',
    layout: 'guide',
    input: 'Caller-owned views, navigation groups, notes and transcript lines',
  },
  {
    slug: 'field-operations-console',
    category: 'Field consoles',
    title: 'Operations console',
    description: 'A dense status readout with a gauge, sparkline values and native records table.',
    kind: 'FieldConsole',
    layout: 'monitor',
    input: 'Caller-owned views, navigation, progress, trend, operating records and status',
  },
  {
    slug: 'field-theme-console',
    category: 'Field consoles',
    title: 'Theme and type console',
    description: 'A semantic surface register and compact typography samples that follow the active theme.',
    kind: 'FieldConsole',
    layout: 'theme',
    input: 'Optional caller-owned view links, notes and status; uses the active canonical theme',
  },
];

export const operatorBlock = {
  slug: 'operator-session',
  category: 'Field consoles',
  title: 'Recorded operator session',
  description: 'Read boot checks, recovery progress, an exact volume manifest and local inspection transcripts.',
  kind: 'OperatorConsole',
  input: 'Caller-owned snapshot metadata, checks, volumes, recovery jobs, inspection outputs and status',
};
