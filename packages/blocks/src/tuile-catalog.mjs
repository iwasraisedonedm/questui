const entries = [
  ['console', 'Operations Console', 'Inspect a connected operations workspace.'],
  ['app-header', 'AppHeader', 'Read the session, state and context.', 'header'],
  ['key-footer', 'KeyFooter', 'Read the host’s actual keyboard shortcuts.', 'footer'],
  ['panel', 'Panel', 'Frame a named region with recorded output.', 'panel'],
  ['split', 'Split', 'Resize the records and log panes with a native range control.', 'split'],
  ['command-palette', 'CommandPalette', 'Find and open caller-supplied destinations.', 'palette'],
  ['data-table', 'DataTable', 'Sort and filter caller-supplied operations records.', 'table'],
  ['log-view', 'LogView', 'Filter recorded output by content or severity.', 'log'],
  ['notification-center', 'NotificationCenter', 'Read and acknowledge local notifications.', 'notify'],
  ['agent-tree', 'AgentTree', 'Unfold caller-supplied agent groups.', 'ai_agents'],
  ['diff-view', 'DiffView', 'Read labeled additions, removals and unchanged lines.', 'ai'],
  ['approval', 'Approval', 'Dispatch a decision for a caller-supplied request.', 'ai'],
  ['prompt-composer', 'PromptComposer', 'Compose a prompt for a host-owned form endpoint.', 'ai'],
];

export const tuileBlocks = entries.map(([preset, name, description, upstreamModule]) => ({
  slug: 'tuile-' + (preset === 'console' ? 'operations-console' : preset),
  kind: 'TuileOperationsConsole',
  preset,
  ...(upstreamModule ? { upstream: name, upstreamModule } : {}),
  title: 'Tuile ' + name,
  description,
  category: 'Tuile reference library',
  input: 'Caller-owned session, records, commands, notices, logs, agent groups, diff, approval, prompt or shortcuts',
}));

const composerEntries = [
  ['composer-desk', 'AI Composer', 'Compose a local draft alongside a question, plan, queue and session status.'],
  ['slash-menu', 'SlashMenu', 'Search and choose caller-provided commands without running them.'],
  ['mention-picker', 'MentionPicker', 'Search files, symbols and agents supplied by the host.'],
  ['attachment-chips', 'AttachmentChips', 'Review and remove local attachment references.'],
  ['mode-badge', 'ModeBadge', 'Show the mode selected by the host.'],
  ['harness-status', 'HarnessStatus', 'Read caller-reported model, mode and optional usage fields.'],
  ['question-card', 'QuestionCard', 'Select native single or multiple answers.'],
  ['plan-view', 'PlanView', 'Expand plan phases and read explicit task states.'],
  ['message-queue', 'MessageQueue', 'Review and remove queued draft messages.'],
  ['suggestions', 'Suggestions', 'Select or insert proposed text without sending it.'],
];

export const tuileComposerBlocks = composerEntries.map(([preset, name, description]) => ({
  slug: 'tuile-' + preset,
  kind: 'TuileComposerDesk',
  preset,
  ...(preset !== 'composer-desk' ? { upstream: name, upstreamModule: 'ai_compose' } : {}),
  title: 'Tuile ' + name,
  description,
  category: 'Tuile reference library',
  input: 'Caller-owned commands, mentions, attachments, queue, suggestions, status, question, plan or prompt',
}));

export const tuileMonitorBlock = {
  slug: 'tuile-monitor-desk',
  kind: 'TuileMonitorDesk',
  title: 'Tuile Monitor',
  description: 'Inspect CPU, memory, processes, network, and storage together in a terminal-style host snapshot.',
  category: 'Tuile reference library',
  input: 'Caller-owned host, navigation, CPU, memory, process, network and storage readings',
};
