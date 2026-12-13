/** @typedef {{title:string;description:string;mode:string;art?:string[];primary?:string;secondary?:string;field?:string}} Spec */
/** @type {Array<[string,Spec]>} */
const entries = [
  [
    'Basic',
    {
      title: 'No projects yet',
      description: 'Create a project or select a local file to begin.',
      mode: 'project',
      art: ['[ + PROJECT ]'],
      primary: 'Create project',
      secondary: 'Import project',
      field: 'Project name',
    },
  ],
  [
    'No Results',
    {
      title: 'No results found',
      description: 'Try a different term in this sample search.',
      mode: 'retry',
      art: ['[ ? QUERY ]'],
      primary: 'Try again',
      secondary: 'Search help',
    },
  ],
  [
    'Search Input',
    {
      title: '404 — Not found',
      description: 'Try searching the sample page index.',
      mode: 'search',
      art: ['ERR 404', '[ / INDEX ]'],
      secondary: 'Search help',
    },
  ],
  [
    'Add Button',
    {
      title: 'Nothing to see here',
      description: 'Make your first local draft to fill this example.',
      mode: 'post',
      art: ['[ + ]'],
      primary: 'Add post',
      field: 'Post title',
    },
  ],
  [
    'Documents',
    {
      title: 'No documents yet',
      description: 'New documents will appear in this folder.',
      mode: 'document',
      art: ['┌ FILE 01', '│       —', '└───────┘'],
      primary: 'Create document',
      field: 'Document name',
    },
  ],
  [
    'Dashed Upload',
    {
      title: 'Upload files',
      description: 'Choose or drop a file to inspect its name locally; nothing is uploaded.',
      mode: 'upload',
      art: ['[ ↑ FILE ]'],
      primary: 'Choose files',
    },
  ],
  [
    'Inbox',
    {
      title: 'Inbox zero',
      description: 'There are no pending messages in this example.',
      mode: 'inbox',
      art: ['╔═ INBOX ═╗', '║ [ 0 ]   ║', '╚═════════╝'],
    },
  ],
  [
    'Team Members',
    {
      title: 'No team members',
      description: 'Preview a local member entry without sending an invitation.',
      mode: 'team',
      art: ['[ U1 ]', '[ U2 ]', '[ +  ]'],
      primary: 'Add team member',
      field: 'Member name',
    },
  ],
  [
    'No Notifications',
    {
      title: 'No notifications',
      description: 'You’re caught up. New alerts will appear here.',
      mode: 'notifications',
      art: ['[ · 0 ALERTS ]'],
    },
  ],
  [
    'Analytics',
    {
      title: 'No data yet',
      description: 'Choose a sample source or review how sources work.',
      mode: 'analytics',
      art: ['▁ ▂ ▁ ▃', '────────'],
      primary: 'Connect data source',
      secondary: 'Learn more',
      field: 'Source name',
    },
  ],
  [
    'Bookmarks',
    {
      title: 'No bookmarks',
      description: 'Save a local bookmark draft to see it here.',
      mode: 'bookmark',
      art: ['╔ MARK ╗', '╚═/══╝'],
      primary: 'Add bookmark',
      field: 'Bookmark title',
    },
  ],
  [
    'Tasks',
    {
      title: 'All clear',
      description: 'No tasks are queued in this example.',
      mode: 'task',
      art: ['[✓] DONE', '[ ] NEXT'],
      primary: 'Create task',
      field: 'Task name',
    },
  ],
  [
    'Automations',
    {
      title: 'No automations yet',
      description: 'Sketch a sample workflow without starting an automation.',
      mode: 'automation',
      art: ['TRIGGER', '→ ACTION', '→ STATUS'],
      primary: 'Create new automation',
      field: 'Workflow name',
    },
  ],
  [
    'Comments Board',
    {
      title: 'Be the first to share a thought',
      description: 'Comments will appear in this review board.',
      mode: 'comments',
      art: ['U1 · ───', 'U2 · ───', 'U3 · ───'],
    },
  ],
  [
    'Stacked Products',
    {
      title: 'No products',
      description: 'Items will appear in the product list when added.',
      mode: 'products',
      art: ['[ ITEM 01 ]', '[ ITEM 02 ]', '[ ITEM 03 ]'],
    },
  ],
  [
    'Search File Cards',
    {
      title: 'Looking for something?',
      description: 'Search a file name, type, or phrase in the workspace.',
      mode: 'files',
      art: ['[ TXT ]', '[ PDF ]', '[ CSV ]'],
    },
  ],
  [
    'Chat Bubbles',
    {
      title: 'No messages yet',
      description: 'Preview a first message locally. It won’t be sent.',
      mode: 'chat',
      art: ['U1 > ─────', '───── < U2', 'U1 > ───'],
      primary: 'Send a message',
      field: 'Draft message',
    },
  ],
  [
    'Credit Card',
    {
      title: 'No payment methods',
      description: 'Preview the next step using sample methods only.',
      mode: 'payment',
      art: ['[ CARD ]', '•••• •••• •••• 0000'],
      primary: 'Add payment method',
    },
  ],
  [
    'Connected Nodes',
    {
      title: 'No integrations',
      description: 'Preview available examples without connecting a service.',
      mode: 'integrations',
      art: ['[ APP ]', '─ [ HUB ] ─', '[ DATA ]'],
      primary: 'Browse integrations',
      secondary: 'Learn more',
    },
  ],
  [
    'Events Calendar',
    {
      title: 'No upcoming events',
      description: 'Create a draft event without touching a calendar.',
      mode: 'event',
      art: ['MO TU WE TH FR', '01 02 03 04 05', '08 09 10 11 12'],
      primary: 'Create event',
      field: 'Event title',
    },
  ],
];
export const reuiEmptyRecipes = entries.map(([title, spec], i) => ({ id: 'reui-empty-' + (i + 1), title, spec }));
