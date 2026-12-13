/** @typedef {{label:string,mode:string,controls:string[]}} AdvancedGroupPreset */
export const reuiAdvancedGroupPresets = [
  {
    id: 'reui-button-group-24',
    title: 'Dashboard Views',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Dashboard Views',
      mode: 'views',
      controls: ['r:View:Grid|List|Table'],
    }),
  },
  {
    id: 'reui-button-group-25',
    title: 'Rating Scale',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Rating Scale',
      mode: 'rating',
      controls: ['r:Rating:1|2|3|4|5'],
    }),
  },
  {
    id: 'reui-button-group-26',
    title: 'User Selection',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'User Selection',
      mode: 'members',
      controls: ['s:Team member:Avery Chen|Nia Brooks|Sam Rivera', 'b:Add tag|Settings'],
    }),
  },
  {
    id: 'reui-button-group-27',
    title: 'Status Select',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Status Select',
      mode: 'tasks',
      controls: ['s:Status:In progress|Completed|Pending|Cancelled|Rejected', 'i:Search tasks'],
    }),
  },
  {
    id: 'reui-button-group-28',
    title: 'Volume Control',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Volume Control',
      mode: 'volume',
      controls: ['b:Decrease volume|Mute|Increase volume', 'v:Volume'],
    }),
  },
  {
    id: 'reui-button-group-29',
    title: 'Follower Count',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Follower Count',
      mode: 'followers',
      controls: ['b:Follow', 'c:Followers'],
    }),
  },
  {
    id: 'reui-button-group-30',
    title: 'Active Count',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Active Count',
      mode: 'active',
      controls: ['c:Following', 'b:Star'],
    }),
  },
  {
    id: 'reui-button-group-31',
    title: 'Share Caption',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Share Caption',
      mode: 'share',
      controls: ['b:Share', 'c:Shares'],
    }),
  },
  {
    id: 'reui-button-group-32',
    title: 'Sort & View',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Sort & View',
      mode: 'sort-view',
      controls: ['m:Sort by:Name|Recently updated|Owner', 'm:Group by:Project|Domain|Team', 'r:View:Grid|List'],
    }),
  },
  {
    id: 'reui-button-group-33',
    title: 'Select Controls',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Select Controls',
      mode: 'selects',
      controls: [
        's:Environment:Production|Staging|Development',
        's:Time range:Last hour|Last 6 hours|Last 12 hours|Last 24 hours|Last 3 days|Last 7 days|Last 14 days|Last 30 days',
      ],
    }),
  },
  {
    id: 'reui-button-group-34',
    title: 'Segmented Control',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Segmented Control',
      mode: 'segments',
      controls: ['r:Dimension:Routes|Paths|Bot name', 'm:Group options:All results|Errors only|Saved views'],
    }),
  },
  {
    id: 'reui-button-group-35',
    title: 'Numbered Pagination',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Numbered Pagination',
      mode: 'page',
      controls: ['b:Previous page|1|2|3|4|5|Next page'],
    }),
  },
  {
    id: 'reui-button-group-36',
    title: 'View Switcher',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'View Switcher',
      mode: 'view-switch',
      controls: ['b:List view|Grid view|Table view'],
    }),
  },
  {
    id: 'reui-button-group-37',
    title: 'Zoom Controls',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Zoom Controls',
      mode: 'zoom',
      controls: ['b:Zoom out', 'v:Zoom', 'b:Zoom in'],
    }),
  },
  {
    id: 'reui-button-group-38',
    title: 'Media Controls',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Media Controls',
      mode: 'media',
      controls: ['b:Skip back|Play|Skip forward'],
    }),
  },
  {
    id: 'reui-button-group-39',
    title: 'Split Button',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Split Button',
      mode: 'split',
      controls: ['b:Save', 'a:More options:Save draft|Save and publish'],
    }),
  },
  {
    id: 'reui-button-group-40',
    title: 'Vertical List',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Vertical List',
      mode: 'vertical',
      controls: ['b:Dashboard|Analytics|Settings|Help'],
    }),
  },
  {
    id: 'reui-button-group-41',
    title: 'Model Selector',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Model Selector',
      mode: 'model',
      controls: ['r:Model:GPT-4o|Claude|Gemini'],
    }),
  },
  {
    id: 'reui-button-group-42',
    title: 'Order Type',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Order Type',
      mode: 'order',
      controls: ['r:Order type:Market|Limit|Stop|Stop-limit'],
    }),
  },
  {
    id: 'reui-button-group-43',
    title: 'Buy Sell Hold',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Buy Sell Hold',
      mode: 'position',
      controls: ['r:Position:Buy|Hold|Sell'],
    }),
  },
  {
    id: 'reui-button-group-44',
    title: 'Pipeline Stage',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Pipeline Stage',
      mode: 'stage',
      controls: ['b:Previous stage', 'm:Jump to stage:Prospect|Qualified|Proposal|Negotiation|Closed', 'b:Next stage'],
    }),
  },
  {
    id: 'reui-button-group-45',
    title: 'Environment Switcher',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Environment Switcher',
      mode: 'environments',
      controls: ['r:Environment:Dev|Staging|Production'],
    }),
  },
  {
    id: 'reui-button-group-46',
    title: 'Time Interval',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Time Interval',
      mode: 'interval',
      controls: ['r:Interval:1h|1d|7d|30d'],
    }),
  },
  {
    id: 'reui-button-group-47',
    title: 'Review Actions',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Review Actions',
      mode: 'review',
      controls: ['b:Approve', 'a:More approval options:Request changes|Reject'],
    }),
  },
  {
    id: 'reui-button-group-48',
    title: 'Export Toolbar',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Export Toolbar',
      mode: 'export',
      controls: [
        'b:Filter|Export CSV',
        'a:More export options:Export Excel|Export JSON|Export PDF',
        'r:View:Grid|List',
      ],
    }),
  },
  {
    id: 'reui-button-group-49',
    title: 'Vertical Nav',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Vertical Nav',
      mode: 'nav',
      controls: ['n:Workspace:Dashboard|Analytics|Settings|Help'],
    }),
  },
  {
    id: 'reui-button-group-50',
    title: 'Filter Sort More',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Filter Sort More',
      mode: 'filter-sort',
      controls: [
        'm:Filter:All records|Active|Archived',
        'm:Sort:Newest|Oldest|Name',
        'a:More options:Copy link|Share|Export|Settings',
      ],
    }),
  },
  {
    id: 'reui-button-group-51',
    title: 'Create Menu',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Create Menu',
      mode: 'create',
      controls: ['b:New', 'a:Create:New customer|New order|New invoice'],
    }),
  },
  {
    id: 'reui-button-group-52',
    title: 'Dashboard Actions',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Dashboard Actions',
      mode: 'dashboard',
      controls: ['b:Refresh|Share', 'a:More options:Edit dashboard|Export CSV|Export PNG'],
    }),
  },
  {
    id: 'reui-button-group-53',
    title: 'Publish Controls',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Publish Controls',
      mode: 'publish',
      controls: [
        'b:Publish',
        'm:More publish options:Publish now|Schedule|Save draft',
        'a:More actions:Duplicate|View history|Archive|Delete',
      ],
    }),
  },
  {
    id: 'reui-button-group-54',
    title: 'Service Selectors',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Service Selectors',
      mode: 'services',
      controls: [
        'm:Select API service:Inventory|Billing|Search',
        'm:Select environment:Production|Staging|Development',
        'm:Select API version:v1|v2|v3',
      ],
    }),
  },
  {
    id: 'reui-button-group-55',
    title: 'Payout Release',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Payout Release',
      mode: 'payout',
      controls: ['b:Hold|Release', 'a:More payout actions:Change destination|Export receipt|Cancel payout'],
    }),
  },
  {
    id: 'reui-button-group-56',
    title: 'File Attachment',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'File Attachment',
      mode: 'file',
      controls: ['d:Q4 product roadmap.txt', 'b:Attachment details'],
    }),
  },
  {
    id: 'reui-button-group-57',
    title: 'Agent Mode',
    spec: /** @type {AdvancedGroupPreset} */ ({
      label: 'Agent Mode',
      mode: 'agent',
      controls: ['r:Agent mode:Assist|Review|Auto', 'm:Select credit cap:10 credits|25 credits|50 credits'],
    }),
  },
];
