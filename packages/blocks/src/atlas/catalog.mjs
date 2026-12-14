/** First-wave block patterns. References guide composition; all examples are original Astro. */
/** @type {Array<[string, string, string, string, string[], [string, string]]>} */
const entries = [
  [
    'application-shell',
    'Application shell',
    'A compact app frame with clear route, identity, and working area.',
    'ApplicationShell',
    ['Tuile', 'WebTUI'],
    ['split', 'terminal'],
  ],
  [
    'navigation-index',
    'Navigation index',
    'Route groups that keep the active destination visible.',
    'NavigationIndex',
    ['Textfox', 'Chánh Đại'],
    ['sidebar', 'rail'],
  ],
  [
    'command-console',
    'Command console',
    'Documented actions with explicit shortcuts and no hidden execution.',
    'CommandConsole',
    ['TermCN', 'Charm Bubbles'],
    ['history', 'palette'],
  ],
  [
    'split-inspector',
    'Split inspector',
    'A selected record beside its contextual detail.',
    'SplitInspector',
    ['Tuile', 'Textual'],
    ['records', 'diagnostics'],
  ],
  [
    'status-dashboard',
    'Status dashboard',
    'Current service state with readable evidence and trend context.',
    'StatusDashboard',
    ['TermCN', 'Pixel UI'],
    ['metrics', 'signals'],
  ],
  [
    'data-table',
    'Data table',
    'Dense records with stable columns and row-level state.',
    'DataTable',
    ['Textual', 'tui-rs'],
    ['operations', 'comparison'],
  ],
  [
    'file-navigator',
    'File navigator',
    'Local files presented as either a hierarchy or recent work.',
    'FileNavigator',
    ['Textual', 'Bubble Tea'],
    ['tree', 'recent'],
  ],
  [
    'setup-flow',
    'Setup flow',
    'Progressive setup with current step, requirements, and completion state.',
    'SetupFlow',
    ['Bubble Tea', 'PromptUI'],
    ['steps', 'checklist'],
  ],
  [
    'task-checklist',
    'Task checklist',
    'A scannable set of tasks with ownership and completion state.',
    'TaskChecklist',
    ['tui-rs', 'Charm Bubbles'],
    ['grouped', 'owners'],
  ],
  [
    'activity-timeline',
    'Activity timeline',
    'Ordered events with time, actor, and meaningful outcome.',
    'ActivityTimeline',
    ['Textfox', 'TermCN'],
    ['chronological', 'grouped'],
  ],
  [
    'conversation-thread',
    'Conversation thread',
    'A readable exchange that distinguishes people, agents, and tool output.',
    'ConversationThread',
    ['TermCN', 'Bubble Tea'],
    ['support', 'agent'],
  ],
  [
    'change-review',
    'Change review',
    'A review surface that pairs exact changes with a decision checklist.',
    'ChangeReview',
    ['Textual', 'Pixel UI'],
    ['diff', 'release'],
  ],
  [
    'access-review',
    'Access review',
    'A review queue that exposes identity, scope, and decision status.',
    'AccessReview',
    ['UIAble', 'TUIMorphic'],
    ['roles', 'approvals'],
  ],
  [
    'settings-panel',
    'Settings panel',
    'A settings form with explicit save context and grouped fields.',
    'SettingsPanel',
    ['UIAble', 'TUIMorphic'],
    ['profile', 'workspace'],
  ],
  [
    'analytics-panel',
    'Analytics panel',
    'A compact data story with chart, legend, and exact values.',
    'AnalyticsPanel',
    ['TermCN', 'Pixel UI'],
    ['trend', 'distribution'],
  ],
];

/** @type {Array<{slug:string,title:string,description:string,component:string,references:string[],variants:Array<{id:string,label:string,usage:string}>}>} */
export const blockAtlas = entries.map(([slug, title, description, component, references, variants]) => ({
  slug,
  title,
  description,
  component,
  references,
  variants: variants.map((id) => ({
    id,
    label: id.replaceAll('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()),
    usage: `---\nimport ${component} from '../components/${component}.astro';\nimport 'questui/styles.css';\n---\n\n<${component} variant="${id}" />`,
  })),
}));

if (blockAtlas.length !== 15 || blockAtlas.some(({ variants }) => variants.length !== 2)) {
  throw new Error('The first block atlas wave must contain 15 types and two variants per type.');
}
