const entries = [
  [
    'workbench-repository-review',
    'Repository Review Desk',
    'Browse a changed-file tree, inspect patches, and read the reported review checks.',
    'RepositoryWorkbench',
    'Repository status, changed paths and patch lines, reviewer summary, and check results',
  ],
  [
    'workbench-run-log',
    'Run & Log Explorer',
    'Read recorded stages, filter log output by text and severity, and open artifact destinations.',
    'RunLogWorkbench',
    'Run history, selected run with stages and log lines, and optional artifact links',
  ],
  [
    'workbench-agent-run',
    'Agent Run Inspector',
    'Review tool calls, decision evidence, file changes, and token usage for one recorded run.',
    'AgentRunWorkbench',
    'Selected run with ordered events, tool details, recorded decisions, changed files, and token counts',
  ],
  [
    'workbench-release-rollback',
    'Release & Rollback Desk',
    'Compare environment revisions and verification gates before reviewing a rollback target.',
    'ReleaseWorkbench',
    'Environments, deployment history, verification gates, and an optional read-only rollback preview',
  ],
  [
    'workbench-versioned-docs',
    'Versioned Docs Shell',
    'Switch project or version and browse a documentation tree alongside a real article outline.',
    'DocsWorkbench',
    'Project/version destinations, breadcrumbs, navigation tree, search route, and article sections',
  ],
  [
    'workbench-access-audit',
    'Access & Audit Console',
    'Read role permissions, compare policy changes, and trace recorded access events.',
    'AccessAuditWorkbench',
    'Scope facts, role matrix, policy diff, and an audit-event snapshot',
  ],
  [
    'workbench-keyboard-command',
    'Keyboard Command Center',
    'Find available actions in a keyboard-searchable palette, with a linked directory as fallback.',
    'CommandWorkbench',
    'Action groups, destinations, and accurate shortcut hints for the host',
  ],
];
export const workbenchBlocks = entries.map(([slug, title, description, kind, input]) => ({
  slug,
  category: 'Terminal workbenches',
  title,
  description,
  kind,
  input,
}));
