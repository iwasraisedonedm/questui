const entries = [
  ['shell', 'Terminal workspace shell', 'Frame a recorded output stream and a separate command-reference pane.'],
  ['outline', 'Nested operations outline', 'Read a task hierarchy in a native nested list.'],
  ['help', 'Operator help index', 'Pair command signatures with terse explanations and usage notes.'],
  ['info', 'Terminal fact register', 'Read named facts and optional related data in a compact definition list.'],
  [
    'access',
    'Access route screen',
    'Choose a caller-provided sign-in or account-help route without implementing authentication.',
  ],
  ['setup', 'Staged setup screen', 'Read setup prerequisites and explicit done, next, and later states.'],
  ['splash', 'Static startup screen', 'Show a square startup plate with real status supplied by the host.'],
  ['usage', 'Capacity usage screen', 'Compare exact readings, caller-provided targets, and historical trends.'],
  [
    'welcome',
    'Workspace welcome screen',
    'Read the orientation notes before choosing an actual workspace destination.',
  ],
];

export const terminalTemplateBlocks = entries.map(([layout, title, description]) => ({
  slug: `terminal-template-${layout}`,
  category: 'Terminal templates',
  kind: 'TerminalTemplate',
  input: 'Caller-owned copy, links, command references, notes, readings, or step data depending on layout',
  layout,
  title,
  description,
}));
