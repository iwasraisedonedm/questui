type Item = {
  label: string;
  mark?: string;
  key?: string;
  detail?: string;
  disabled?: boolean;
  danger?: boolean;
  checked?: boolean;
  radio?: string;
  children?: Item[];
};
type Kind =
  | 'action'
  | 'field'
  | 'textarea'
  | 'menu'
  | 'select'
  | 'text'
  | 'badge'
  | 'avatar'
  | 'spinner'
  | 'key'
  | 'output'
  | 'file'
  | 'link'
  | 'tooltip'
  | 'choice'
  | 'toggle'
  | 'step'
  | 'clear'
  | 'copy'
  | 'reveal'
  | 'download';
export type Unit = {
  kind: Kind;
  label: string;
  mark?: string;
  value?: string;
  type?: 'text' | 'email' | 'search' | 'tel' | 'password' | 'url' | 'number';
  items?: Item[];
  primary?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  readonly?: boolean;
  replace?: boolean;
  count?: boolean;
  decorative?: boolean;
  on?: boolean;
  max?: number;
  tone?: 'neutral' | 'success' | 'danger' | 'accent' | 'warning';
};
type Config = {
  label: string;
  rows: Unit[][];
  caption?: string;
  error?: string;
  vertical?: boolean;
  separate?: boolean;
};
const u = (kind: Kind, label: string, attrs: Partial<Unit> = {}): Unit => ({ kind, label, ...attrs });
const b = (label: string, mark?: string) => u('action', label, mark === undefined ? {} : { mark });
const p = (label: string) => u('action', label, { primary: true });
const t = (label: string) => u('text', label);
const k = (label: string) => u('key', label);
const g = (label: string, tone: Unit['tone'] = 'neutral') => u('badge', label, { tone });
const f = (label: string, attrs: Partial<Unit> = {}) => u('field', label, attrs);
const s = (label: string) => f(label, { type: 'search' });
const ta = (label: string, max?: number) => u('textarea', label, max === undefined ? {} : { max });
const m = (label: string, options: (string | Item)[], attrs: Partial<Unit> = {}) =>
  u('menu', label, { items: options.map((item) => (typeof item === 'string' ? { label: item } : item)), ...attrs });
const sel = (label: string, options: string[], value?: string) =>
  u('select', label, { items: options.map((label) => ({ label })), ...(value === undefined ? {} : { value }) });
const choice = (label: string, on = false, mark?: string) =>
  u('choice', label, { on, ...(mark === undefined ? {} : { mark }) });
const step = (label: string, value: number, mark: string) => u('step', label, { value: String(value), mark });
const out = (label: string, value = 'value') => u('output', label, { value });
const row = (label: string, units: Unit[], extra: Partial<Config> = {}): Config => ({ label, rows: [units], ...extra });
const rows = (label: string, ...units: Unit[][]): Config => ({ label, rows: units });
const filter = ['All records', 'Recent', 'Archived'];
const views = [choice('Grid view', true, '▦'), choice('List view', false, '≡'), choice('Table view', false, '▤')];
const searchClear = u('clear', 'Clear search', { mark: '×' });
const pager = (count: number, current: number) =>
  Array.from({ length: count }, (_, i) => choice(String(i + 1), i + 1 === current));
const stages = ['Intake', 'Qualified', 'Proposal', 'Won'];
export const buttonGroups: Config[] = [
  row('Buttons', [b('Button'), b('Another button')]),
  row('Button and field', [b('Button'), f('Type something here…')]),
  row('Draft controls', [g('Draft'), b('Edit')]),
  row('Update environment', [
    p('Update'),
    m('Environment', ['Production', 'Staging', 'Development'], { mark: 'Select' }),
  ]),
  row('Team controls', [
    u('avatar', 'Alex', { value: 'AJ' }),
    u('avatar', 'Casey', { value: 'CL' }),
    u('avatar', 'Sam', { value: 'SR' }),
    m('Team', ['Team settings', 'Manage members', 'Team preferences', 'Open dashboard']),
  ]),
  row('Icon actions', [b('Search', '⌕'), b('Copy', '▣'), b('Share', '↗')]),
  row('Branch status', [
    g('▪ Production', 'success'),
    m('main', ['main', 'develop', 'feature/auth'], { replace: true }),
  ]),
  row('Like counter', [u('toggle', 'Like', { mark: '+1', value: '456' }), out('456')]),
  rows(
    'Conversation composer',
    [b('Add attachment', '+'), m('Context', ['Include repository', 'Include terminal']), g('Agent', 'accent')],
    [f('Send a message…'), b('Voice mode', '◉'), p('Send')],
  ),
  row('Pagination', [step('Previous page', -1, '←'), ...pager(3, 1), out('1'), step('Next page', 1, '→')]),
  rows('Split pagination', [step('Previous page', -1, '←'), ...pager(3, 1), out('1'), step('Next page', 1, '→')]),
  row('Text alignment', [
    choice('Align left', true, '|≡'),
    choice('Align center', false, '≡'),
    choice('Align right', false, '≡|'),
    choice('Align justify', false, '▤'),
  ]),
  row('Vertical arithmetic', [b('Add', '+'), b('Subtract', '−')], { vertical: true }),
  {
    ...rows('Tools', [b('Search', '⌕'), u('copy', 'Copy', { mark: '▣' })], [b('Share', '↗'), b('Trash', '×')]),
    vertical: true,
  },
  row('Repository stars', [
    u('toggle', 'Star', { mark: '☆', value: '2400' }),
    out('2400'),
    m('Star options', ['Add to favorites', 'Save to list'], { mark: '⋯' }),
  ]),
  row('Search and filter', [m('Filter', filter), s('Filter records…'), searchClear]),
  row('Conversation controls', [
    m('Conversation', ['Rename', 'Duplicate', 'Move', 'Share', 'Archive', { label: 'Delete', danger: true }]),
  ]),
  row('Git operations', [
    m('Branch', ['main', 'develop', 'feature/auth'], { mark: 'main', replace: true }),
    p('Execute'),
    m('Commit options', ['Commit & push', 'Commit & sync', 'Amend last commit'], { mark: '⋯' }),
  ]),
  row('Search with menu', [m('Filter', filter), s('Filter records…')]),
  row('Search with button', [s('Filter records…'), p('Search'), m('Record filter', filter, { mark: '⌄' })]),
  row('File actions', [
    m('File type', ['New file', 'New folder', 'New workspace'], { mark: 'Filter' }),
    f('Enter file name…'),
  ]),
  row('File controls', [b('Files'), b('Folder'), u('action', 'Trash', { disabled: true })]),
  row('Separated file actions', [b('Files'), b('Folder'), b('Trash')], { separate: true }),
  row('Dashboard views', views),
  row('Rating scale', [...pager(5, 0)], { caption: 'Not likely ← 1–5 → Very likely' }),
  row('Team members', [
    sel('Team members', ['Alex Johnson', 'Casey Liu', 'Sam Rivera']),
    b('Add tag', '+'),
    b('Settings', '⚙'),
  ]),
  row('Task status', [sel('Task status', ['Open', 'In progress', 'Done']), s('Search tasks…')]),
  row('Audio level', [step('Decrease volume', -10, '−'), out('50%'), step('Increase volume', 10, '+')]),
  row('Followers', [u('toggle', 'Follow', { value: '2400' }), out('2400')]),
  row('Active following', [u('toggle', 'Following', { on: true, value: '2399' }), out('2400')]),
  row('Share caption', [p('Share'), t('Anyone with the link')]),
  row('Sort and view', [m('Sort', ['Newest', 'Oldest', 'Recently updated'], { replace: true }), ...views.slice(0, 2)]),
  row('Plan controls', [
    sel('Product', ['Observability Plus', 'Terminal Core']),
    sel('Billing interval', ['Monthly', 'Yearly']),
  ]),
  row('Segmented controls', [
    m('Group', ['All teams', 'Operations', 'Product']),
    choice('Sort by name', true),
    choice('Export data'),
  ]),
  row('Numbered pagination', [step('Previous page', -1, '←'), ...pager(3, 1), out('1'), step('Next page', 1, '→')]),
  row('View switcher', [
    choice('List view', true, '≡'),
    choice('Grid view', false, '▦'),
    choice('Table view', false, '▤'),
  ]),
  row('Zoom', [step('Zoom out', -10, '−'), out('80%'), step('Zoom in', 10, '+')]),
  row('Media controls', [
    step('Skip back', -1, '|‹'),
    u('toggle', 'Play', { mark: '▸' }),
    out('1'),
    step('Skip forward', 1, '›|'),
  ]),
  row('Save split', [
    p('Save'),
    m('More options', ['Save and publish', 'Save as draft', 'Save and exit'], { mark: '⌄' }),
  ]),
  row('Vertical actions', [b('Edit', '✎'), b('Share', '↗'), b('Archive', '▣')], { vertical: true }),
  row('Model selector', [
    m(
      'Model',
      [
        { label: 'GPT-5', mark: '▦', detail: 'Pro' },
        { label: 'Claude Sonnet', mark: '◇', detail: 'Standard' },
        { label: 'Gemini Flash', mark: '✦', detail: 'Fast' },
      ],
      { replace: true },
    ),
  ]),
  row('Order type', [choice('Market', true), choice('Limit'), choice('Stop')]),
  row('Trading intent', [choice('Buy', true), choice('Sell'), choice('Hold')], { caption: 'Local selection only' }),
  row('Pipeline stage', [
    step('Previous stage', -1, '←'),
    out('1'),
    m('Jump to stage', stages, { replace: true }),
    step('Next stage', 1, '→'),
  ]),
  row('Environment', [
    g('▪ Live', 'success'),
    m('Environment', ['Production', 'Staging', 'Development'], { replace: true }),
  ]),
  row('Time interval', [choice('1h', true), choice('24h'), choice('7d'), choice('30d')]),
  row('Review actions', [
    p('Approve'),
    m('More approval options', ['Request changes', 'Approve with notes', 'Reject'], { mark: '⌄' }),
  ]),
  row('Export toolbar', [
    m('Filter', ['All results', 'Filtered results']),
    u('download', 'Export'),
    m('More export options', ['CSV', 'PDF', 'JSON'], { mark: '⌄' }),
    ...views.slice(0, 2),
  ]),
  row(
    'Navigation',
    [
      u('link', '⌂ Home', { value: '/' }),
      u('link', '▤ Catalog', { value: '/catalog/' }),
      u('link', '◇ Patterns', { value: '/reference-patterns/' }),
    ],
    { vertical: true },
  ),
  row('Filter, sort and more', [
    m('Filter', ['All', 'Active', 'Archived']),
    m('Sort', ['Newest', 'Oldest']),
    m('More options', ['Share', 'Export', 'Reset'], { mark: '⋯' }),
  ]),
  row('Create', [p('New'), m('Create', ['New project', 'New folder', 'New workspace'], { mark: '⌄' })]),
  row('Dashboard actions', [
    b('Refresh', '↻'),
    b('Share', '↗'),
    u('download', 'Export'),
    m('More options', ['CSV', 'PDF', 'JSON'], { mark: '⋯' }),
  ]),
  row('Publish controls', [
    b('Preview'),
    p('Publish'),
    m('More publish options', ['Publish now', 'Schedule', 'Save draft'], { mark: '⌄' }),
    m('More actions', ['Archive', 'Delete'], { mark: '⋯' }),
  ]),
  row('API selectors', [
    sel('Select API service', ['Billing', 'Identity', 'Reports']),
    sel('Select environment', ['Production', 'Staging']),
    sel('Select API version', ['v1', 'v2']),
  ]),
  row(
    'Payout release',
    [
      t('$1,480.00'),
      p('Release'),
      m('More payout actions', ['Schedule', 'Review details', 'Cancel release'], { mark: '⌄' }),
    ],
    { caption: 'Synthetic payout fixture. No transfer.' },
  ),
  row('File attachment', [
    t('▤ runbook.txt'),
    u('download', 'Download attachment', { mark: '↓', value: 'runbook.txt' }),
  ]),
  row('Agent mode', [
    choice('Ask', true),
    choice('Plan'),
    choice('Act'),
    m('Select credit cap', ['25 credits', '50 credits', '100 credits'], { replace: true }),
  ]),
];
export const inputGroups: Config[] = [
  row('Search', [s('Search…')]),
  row('Disabled field', [f('Disabled field', { disabled: true })]),
  row('Invalid field', [f('Invalid field', { invalid: true, value: 'invalid#' })], { error: 'Enter a valid value.' }),
  row('Search prefix', [t('⌕'), s('Search…')]),
  row('Email suffix', [f('you@example.com', { type: 'email' }), t('✉')]),
  row('Listening input', [t('◉'), f('Listening…'), t('◫')]),
  row('URL prefix', [t('https://'), f('example.com')]),
  row('Email domain', [f('username'), t('@gmail.com')]),
  row('Currency amount', [t('$'), f('0.00', { type: 'number' }), t('USD')]),
  row('Submit query', [s('Query…'), p('Search')]),
  row('Copy link', [
    f('Share URL', { value: 'https://reui.io/share', readonly: true }),
    u('copy', 'Copy link', { mark: '▣' }),
  ]),
  row('Phone number', [
    m('Calling code', ['US +1', 'UK +44', 'DE +49'], { mark: '+1', replace: true }),
    f('123 456 7890', { type: 'tel' }),
  ]),
  row('Search shortcut', [t('⌕'), s('Search documentation…'), k('⌘ K')]),
  row('Request limit', [
    f('Monthly request limit', { type: 'number', value: '5000' }),
    u('tooltip', 'Monthly request limit', { mark: '?' }),
  ]),
  row('Loading username', [f('Username', { value: 'shadcn_ui' }), u('spinner', 'Checking username')]),
  rows('User profile', [t('User profile')], [f('First name')]),
  rows('Description', [ta('Description…', 280)], [out('0 / 280', 'chars')]),
  rows(
    'AI chat prompt',
    [ta('Ask AI anything…')],
    [u('file', 'Attach'), m('Model', ['Standard', 'Fast', 'Reasoning']), b('Voice', '◉'), p('Send')],
  ),
  rows(
    'AI chat attachments',
    [g('▤ context.md'), g('▤ design-notes.txt')],
    [ta('Plan, search, build anything')],
    [u('file', 'Add files'), m('Context', ['Workspace', 'Current file', 'Terminal']), p('Send')],
  ),
  row('Search components', [t('Search components'), s('Search…')]),
  row('Component actions', [
    f('Component name…'),
    b('Search', '⌕'),
    u('copy', 'Copy name', { mark: '▣' }),
    b('Open docs', '↗'),
  ]),
  row('Secure connection', [
    f('Website', { type: 'url', value: 'https://reui.io' }),
    m(
      'Secure connection',
      [{ label: 'HTTPS active', detail: 'Encrypted connection' }, { label: 'Connection details' }],
      { mark: '▪' },
    ),
  ]),
  row('AI shortcut', [t('✦'), f('Ask AI to generate…'), k('⌘'), k('↵ Enter')]),
  row('Confirmed username', [f('Username', { value: 'reui_dev' }), g('✓ Available', 'success')]),
  row('Search results', [s('Search logs…'), out('5 results', 'results')]),
  rows('Feedback', [ta('Share your thoughts…')], [u('file', 'Add file'), b('Cancel'), p('Post')]),
  row('Domain segments', [t('https://'), f('example'), t('.com')]),
  row('File name actions', [f('Enter file name'), m('File actions', ['Rename', 'Duplicate'], { mark: '⋯' })]),
  row('Product category', [
    t('⌕'),
    s('Search products'),
    m('Category', ['All categories', 'Hardware', 'Software'], { replace: true }),
  ]),
  row('Inline currency', [t('€'), f('0.00', { type: 'number' }), t('EUR')], { separate: true }),
  rows('Amount with lower addon', [t('€'), f('0.00', { type: 'number' })], [t('EUR'), out('Amount in euros', 'text')]),
  row('Member role', [
    u('avatar', 'Lee Reyes', { value: 'LR' }),
    f('Email or username', { value: '@shadcn' }),
    sel('Role', ['Viewer', 'Editor', 'Owner']),
  ]),
  rows(
    'Project save',
    [f('Enter project name…'), g('Draft', 'warning')],
    [ta('Description as multiple lines of text are supported…')],
    [b('Discard'), p('Save project')],
  ),
  row('AI prompt', [
    m(
      'Add photos & files',
      [
        'Add photos & files',
        'Create image',
        'Thinking',
        'Deep research',
        'Shopping research',
        {
          label: 'More',
          children: [
            { label: 'Study and learn' },
            { label: 'Web search' },
            { label: 'Canvas' },
            { label: 'Explore apps' },
          ],
        },
      ],
      { mark: '+' },
    ),
    f('Ask anything'),
    b('Voice', '◉'),
    p('Send'),
  ]),
  row('Password visibility', [f('Enter password', { type: 'password' }), u('reveal', 'Show password', { mark: '◉' })]),
  row('API request', [
    sel('HTTP method', ['GET', 'POST', 'PUT', 'DELETE'], 'POST'),
    f('API endpoint path', { value: '/v1/agents/run' }),
    p('Send request'),
  ]),
  row('Order search', [
    s('Search orders…'),
    searchClear,
    m(
      'Filter order status',
      [
        { label: 'Pending', checked: false },
        { label: 'Shipped', checked: false },
        { label: 'Cancelled', checked: false },
      ],
      { mark: 'Status', count: true },
    ),
  ]),
  row('Company search', [
    s('Search companies…'),
    searchClear,
    m('Select region', ['All regions', 'Americas', 'Europe', 'Asia-Pacific'], { replace: true }),
  ]),
  row('Contact search', [
    s('Search contacts…'),
    searchClear,
    m('Filter contacts', ['All contacts', 'Active', 'Archived'], { replace: true }),
    m('More actions', ['Bulk email', 'Export CSV', 'Add contact'], { mark: '⋯' }),
  ]),
  row('Share link', [
    f('Share link', { value: 'agentflow.ai/runbooks/q2-review', readonly: true }),
    m('Select visibility', ['Private', 'Workspace only', 'With the link'], { mark: 'Private', replace: true }),
    u('copy', 'Copy link', { mark: '▣' }),
  ]),
];
