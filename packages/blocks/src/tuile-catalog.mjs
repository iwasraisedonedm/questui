const entries = [
  ['console', 'Operations Console', 'Inspect a connected operations workspace.'],
  ['app-header', 'AppHeader', 'Read the session, state and context.'],
  ['key-footer', 'KeyFooter', 'Read the host’s actual keyboard shortcuts.'],
  ['panel', 'Panel', 'Frame a named region with recorded output.'],
  ['split', 'Split', 'Resize the records and log panes with a native range control.'],
  ['command-palette', 'CommandPalette', 'Find and open caller-supplied destinations.'],
  ['data-table', 'DataTable', 'Sort and filter caller-supplied operations records.'],
  ['log-view', 'LogView', 'Filter recorded output by content or severity.'],
  ['notification-center', 'NotificationCenter', 'Read and acknowledge local notifications.'],
  ['agent-tree', 'AgentTree', 'Unfold caller-supplied agent groups.'],
  ['diff-view', 'DiffView', 'Read labeled additions, removals and unchanged lines.'],
  ['approval', 'Approval', 'Dispatch a decision for a caller-supplied request.'],
  ['prompt-composer', 'PromptComposer', 'Compose a prompt for a host-owned form endpoint.'],
];

export const tuileBlocks = entries.map(([preset, name, description]) => ({
  slug: 'tuile-' + (preset === 'console' ? 'operations-console' : preset),
  kind: 'TuileOperationsConsole',
  preset,
  title: 'Tuile ' + name,
  description,
  category: 'Tuile reference library',
  input: 'Caller-owned session, records, commands, notices, logs, agent groups, diff, approval, prompt or shortcuts',
}));
