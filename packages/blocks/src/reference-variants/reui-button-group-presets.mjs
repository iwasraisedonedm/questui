/** @typedef {{label:string, mode:string, buttons:string[],menu?:string,options?:string[]}} GroupPreset */
export const reuiButtonGroupPresets = [
  {
    id: 'reui-button-group-1',
    title: 'Two Buttons',
    spec: /** @type {GroupPreset} */ ({ label: 'Actions', mode: 'actions', buttons: ['Review', 'Approve'] }),
  },
  {
    id: 'reui-button-group-2',
    title: 'Button & Input',
    spec: /** @type {GroupPreset} */ ({ label: 'Labeled input', mode: 'input', buttons: ['Apply:apply'] }),
  },
  {
    id: 'reui-button-group-3',
    title: 'Buttons & Badge',
    spec: /** @type {GroupPreset} */ ({
      label: 'Draft actions',
      mode: 'draft',
      buttons: ['Draft', 'Edit:edit:✎', 'Upload:upload:↑'],
    }),
  },
  {
    id: 'reui-button-group-4',
    title: 'Dropdown Menu',
    spec: /** @type {GroupPreset} */ ({
      label: 'Update environment',
      mode: 'option',
      buttons: ['Update:update'],
      menu: 'Environment',
      options: ['Production', 'Staging', 'Development'],
    }),
  },
  {
    id: 'reui-button-group-5',
    title: 'Team Activity',
    spec: /** @type {GroupPreset} */ ({
      label: 'Team activity',
      mode: 'team',
      buttons: ['Team', 'Add person:add:+', 'History:history:◷'],
      menu: 'Team settings',
      options: ['Members', 'Preferences', 'Open workspace'],
    }),
  },
  {
    id: 'reui-button-group-6',
    title: 'Icon Actions',
    spec: /** @type {GroupPreset} */ ({
      label: 'Image actions',
      mode: 'transform',
      buttons: ['Flip horizontally:flip-x:↔', 'Flip vertically:flip-y:↕', 'Rotate:rotate:↻'],
    }),
  },
  {
    id: 'reui-button-group-7',
    title: 'Status Indicator',
    spec: /** @type {GroupPreset} */ ({
      label: 'Branch status',
      mode: 'branch',
      buttons: ['Refresh:refresh:↻', 'Open branch:open:↗'],
      menu: 'Switch branch',
      options: ['main', 'staging', 'feature/preview'],
    }),
  },
  {
    id: 'reui-button-group-8',
    title: 'Like Counter',
    spec: /** @type {GroupPreset} */ ({ label: 'Like counter', mode: 'like', buttons: ['Like:like:♥'] }),
  },
  {
    id: 'reui-button-group-9',
    title: 'Nested Groups',
    spec: /** @type {GroupPreset} */ ({
      label: 'Message composer',
      mode: 'composer',
      buttons: ['Attach:attach:+', 'Send draft:send:→'],
    }),
  },
  {
    id: 'reui-button-group-10',
    title: 'Basic Pagination',
    spec: /** @type {GroupPreset} */ ({
      label: 'Basic pagination',
      mode: 'page',
      buttons: ['Previous:prev', '1', '2', '3', 'Next:next'],
    }),
  },
  {
    id: 'reui-button-group-11',
    title: 'Split Pagination',
    spec: /** @type {GroupPreset} */ ({
      label: 'Split pagination',
      mode: 'page-split',
      buttons: ['Previous:prev:←', '1', '2', '3', 'Next:next:→'],
    }),
  },
  {
    id: 'reui-button-group-12',
    title: 'Text Alignment',
    spec: /** @type {GroupPreset} */ ({
      label: 'Text alignment',
      mode: 'align',
      buttons: ['Align left:left:≡', 'Align center:center:≡', 'Align right:right:≡', 'Justify:justify:≡'],
    }),
  },
  {
    id: 'reui-button-group-13',
    title: 'Vertical Orientation',
    spec: /** @type {GroupPreset} */ ({
      label: 'Vertical counter',
      mode: 'counter',
      buttons: ['Add:add:+', 'Subtract:subtract:−'],
    }),
  },
  {
    id: 'reui-button-group-14',
    title: 'Vertical Tool Palette',
    spec: /** @type {GroupPreset} */ ({
      label: 'Vertical tool palette',
      mode: 'tools',
      buttons: ['Search:search:⌕', 'Copy:copy:▤', 'Share:share:↗', 'Trash:trash:×'],
    }),
  },
  {
    id: 'reui-button-group-15',
    title: 'Star With Dropdown',
    spec: /** @type {GroupPreset} */ ({
      label: 'Repository actions',
      mode: 'star',
      buttons: ['Star:star:★'],
      menu: 'Repository options',
      options: ['Watch', 'Fork', 'Save to list', 'Share', 'Notifications', 'Report'],
    }),
  },
  {
    id: 'reui-button-group-16',
    title: 'Search Filter Clear',
    spec: /** @type {GroupPreset} */ ({
      label: 'Filter and clear',
      mode: 'filter-clear',
      buttons: ['Clear search:clear:×'],
      menu: 'Filter records',
      options: ['All records', 'Recent', 'Archived'],
    }),
  },
  {
    id: 'reui-button-group-17',
    title: 'Conversation Menu',
    spec: /** @type {GroupPreset} */ ({
      label: 'Conversation',
      mode: 'option',
      buttons: ['Conversation:conversation'],
      menu: 'Conversation options',
      options: [
        'Mute conversation',
        'Mark as read',
        'Report conversation',
        'Block user',
        'Share conversation',
        'Copy link',
        'Delete conversation',
      ],
    }),
  },
  {
    id: 'reui-button-group-18',
    title: 'Git Split Button',
    spec: /** @type {GroupPreset} */ ({
      label: 'Commit changes',
      mode: 'git',
      buttons: ['Commit:commit'],
      menu: 'Commit options',
      options: ['Commit and push', 'Commit and sync', 'Amend last commit'],
    }),
  },
  {
    id: 'reui-button-group-19',
    title: 'Search With Menu',
    spec: /** @type {GroupPreset} */ ({
      label: 'Search with menu',
      mode: 'search-menu',
      buttons: [],
      menu: 'Filter records',
      options: ['All records', 'Recent', 'Archived'],
    }),
  },
  {
    id: 'reui-button-group-20',
    title: 'Search With Button',
    spec: /** @type {GroupPreset} */ ({
      label: 'Search with button',
      mode: 'search-button',
      buttons: ['Search:search:⌕'],
      menu: 'Search scope',
      options: ['All records', 'Recent', 'Archived'],
    }),
  },
  {
    id: 'reui-button-group-21',
    title: 'File Name Menu',
    spec: /** @type {GroupPreset} */ ({
      label: 'New filesystem entry',
      mode: 'filename',
      buttons: [],
      menu: 'Entry type',
      options: ['New file', 'New folder', 'New workspace'],
    }),
  },
  {
    id: 'reui-button-group-22',
    title: 'Disabled Button',
    spec: /** @type {GroupPreset} */ ({
      label: 'Disabled action group',
      mode: 'disabled',
      buttons: ['Files:files:▤', 'Folder:disabled:▣', 'Trash:trash:×'],
    }),
  },
  {
    id: 'reui-button-group-23',
    title: 'Separated Buttons',
    spec: /** @type {GroupPreset} */ ({
      label: 'Separated actions',
      mode: 'separated',
      buttons: ['Files:files:▤', 'Folder:folder:▣', 'Trash:trash:×'],
    }),
  },
];
