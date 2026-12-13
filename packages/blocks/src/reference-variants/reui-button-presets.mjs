/** @typedef {'primary'|'secondary'|'outline'|'quiet'|'danger'|'link'} Tone */
/** @typedef {'xs'|'sm'|'md'|'lg'} Size */
/** @typedef {{label:string,tone?:Tone,size?:Size,before?:string,after?:string,mode?:string}} ButtonPreset */
export const reuiButtonPresets = [
  { id: 'reui-button-1', title: 'Default', spec: /** @type {ButtonPreset} */ ({ label: 'Run action' }) },
  {
    id: 'reui-button-2',
    title: 'Secondary',
    spec: /** @type {ButtonPreset} */ ({ label: 'Queue job', tone: 'secondary' }),
  },
  { id: 'reui-button-3', title: 'Outline', spec: /** @type {ButtonPreset} */ ({ label: 'Inspect', tone: 'outline' }) },
  { id: 'reui-button-4', title: 'Ghost', spec: /** @type {ButtonPreset} */ ({ label: 'View log', tone: 'quiet' }) },
  {
    id: 'reui-button-5',
    title: 'Destructive',
    spec: /** @type {ButtonPreset} */ ({ label: 'Delete draft', tone: 'danger' }),
  },
  { id: 'reui-button-6', title: 'Link', spec: /** @type {ButtonPreset} */ ({ label: 'Read guide', tone: 'link' }) },
  {
    id: 'reui-button-7',
    title: 'Extra Small',
    spec: /** @type {ButtonPreset} */ ({ label: 'Run', tone: 'primary', size: 'xs' }),
  },
  {
    id: 'reui-button-8',
    title: 'Small',
    spec: /** @type {ButtonPreset} */ ({ label: 'Run', tone: 'primary', size: 'sm' }),
  },
  {
    id: 'reui-button-9',
    title: 'Large',
    spec: /** @type {ButtonPreset} */ ({ label: 'Run check', tone: 'primary', size: 'lg' }),
  },
  {
    id: 'reui-button-10',
    title: 'Disabled',
    spec: /** @type {ButtonPreset} */ ({ label: 'Unavailable', mode: 'disabled' }),
  },
  {
    id: 'reui-button-11',
    title: 'Icon Button',
    spec: /** @type {ButtonPreset} */ ({ label: 'Search', before: '⌕', mode: 'icon' }),
  },
  { id: 'reui-button-12', title: 'Icon Right', spec: /** @type {ButtonPreset} */ ({ label: 'Continue', after: '→' }) },
  {
    id: 'reui-button-13',
    title: 'Loading State',
    spec: /** @type {ButtonPreset} */ ({ label: 'Please wait', mode: 'pending' }),
  },
  { id: 'reui-button-14', title: 'Icon Left', spec: /** @type {ButtonPreset} */ ({ label: 'Download', before: '↓' }) },
  {
    id: 'reui-button-15',
    title: 'Invalid State',
    spec: /** @type {ButtonPreset} */ ({ label: 'Invalid action', mode: 'invalid' }),
  },
  {
    id: 'reui-button-16',
    title: 'Secondary Icon Left',
    spec: /** @type {ButtonPreset} */ ({ label: 'Repository', tone: 'secondary', before: '◇' }),
  },
  {
    id: 'reui-button-17',
    title: 'Secondary Icon Right',
    spec: /** @type {ButtonPreset} */ ({ label: 'Open project', tone: 'secondary', after: '↗' }),
  },
  {
    id: 'reui-button-18',
    title: 'Outline Icon Left',
    spec: /** @type {ButtonPreset} */ ({ label: 'Add item', tone: 'outline', before: '+' }),
  },
  {
    id: 'reui-button-19',
    title: 'Outline Icon Right',
    spec: /** @type {ButtonPreset} */ ({ label: 'Options', tone: 'outline', after: '≡' }),
  },
  {
    id: 'reui-button-20',
    title: 'Ghost Icon Left',
    spec: /** @type {ButtonPreset} */ ({ label: 'Settings', tone: 'quiet', before: '≡' }),
  },
  {
    id: 'reui-button-21',
    title: 'Ghost Icon Right',
    spec: /** @type {ButtonPreset} */ ({ label: 'Sign out', tone: 'quiet', after: '↗' }),
  },
  {
    id: 'reui-button-22',
    title: 'Destructive Icon Left',
    spec: /** @type {ButtonPreset} */ ({ label: 'Delete draft', tone: 'danger', before: '×' }),
  },
  {
    id: 'reui-button-23',
    title: 'Destructive Icon Right',
    spec: /** @type {ButtonPreset} */ ({ label: 'Report issue', tone: 'danger', after: '!' }),
  },
  {
    id: 'reui-button-24',
    title: 'Extra Small Icon',
    spec: /** @type {ButtonPreset} */ ({ label: 'Close', tone: 'outline', size: 'xs', before: '×', mode: 'icon' }),
  },
  {
    id: 'reui-button-25',
    title: 'Small Icon',
    spec: /** @type {ButtonPreset} */ ({
      label: 'Notifications',
      tone: 'quiet',
      size: 'sm',
      before: '!',
      mode: 'icon',
    }),
  },
  {
    id: 'reui-button-26',
    title: 'Large Icon',
    spec: /** @type {ButtonPreset} */ ({ label: 'Play', tone: 'primary', size: 'lg', before: '▶', mode: 'icon' }),
  },
  {
    id: 'reui-button-27',
    title: 'Next Link',
    spec: /** @type {ButtonPreset} */ ({ label: 'Back to home', tone: 'link', before: '←' }),
  },
  {
    id: 'reui-button-28',
    title: 'Link Icon Left',
    spec: /** @type {ButtonPreset} */ ({ label: 'Help', tone: 'link', before: '?' }),
  },
  {
    id: 'reui-button-29',
    title: 'Link Icon Right',
    spec: /** @type {ButtonPreset} */ ({ label: 'Read docs', tone: 'link', after: '↗' }),
  },
  {
    id: 'reui-button-30',
    title: 'Large Icon Left',
    spec: /** @type {ButtonPreset} */ ({ label: 'Start check', tone: 'primary', size: 'lg', before: '⚡' }),
  },
  {
    id: 'reui-button-31',
    title: 'Large Icon Right',
    spec: /** @type {ButtonPreset} */ ({ label: 'Send draft', tone: 'primary', size: 'lg', after: '→' }),
  },
  {
    id: 'reui-button-32',
    title: 'Outline Invalid',
    spec: /** @type {ButtonPreset} */ ({ label: 'Invalid outline', tone: 'outline', mode: 'invalid' }),
  },
  {
    id: 'reui-button-33',
    title: 'Ghost Invalid',
    spec: /** @type {ButtonPreset} */ ({ label: 'Invalid quiet', tone: 'quiet', mode: 'invalid' }),
  },
  {
    id: 'reui-button-34',
    title: 'Email Login',
    spec: /** @type {ButtonPreset} */ ({ label: 'Sign in with email', before: '@', mode: 'login' }),
  },
  {
    id: 'reui-button-35',
    title: 'More Less Toggle',
    spec: /** @type {ButtonPreset} */ ({ label: 'Show more', tone: 'quiet', after: '▾', mode: 'more' }),
  },
  {
    id: 'reui-button-36',
    title: 'Outline Social Icons',
    spec: /** @type {ButtonPreset} */ ({ label: 'Connect', tone: 'outline', size: 'sm', mode: 'outline-social' }),
  },
  {
    id: 'reui-button-37',
    title: 'Like Count',
    spec: /** @type {ButtonPreset} */ ({ label: 'Like', before: '+', mode: 'like' }),
  },
  {
    id: 'reui-button-38',
    title: 'Star Count',
    spec: /** @type {ButtonPreset} */ ({ label: 'Star', tone: 'outline', before: '★', mode: 'star' }),
  },
  {
    id: 'reui-button-39',
    title: 'Unread Badge',
    spec: /** @type {ButtonPreset} */ ({ label: 'Inbox', tone: 'outline', before: '□', mode: 'unread' }),
  },
  {
    id: 'reui-button-40',
    title: 'Shortcut Keys',
    spec: /** @type {ButtonPreset} */ ({ label: 'Search', tone: 'outline', before: '⌕', mode: 'shortcut' }),
  },
  {
    id: 'reui-button-41',
    title: 'Copy Feedback',
    spec: /** @type {ButtonPreset} */ ({ label: 'Copy link', tone: 'outline', before: '▤', mode: 'copy' }),
  },
  {
    id: 'reui-button-42',
    title: 'Icon Copy',
    spec: /** @type {ButtonPreset} */ ({ label: 'Copy link', tone: 'outline', before: '▤', mode: 'copy-icon' }),
  },
  {
    id: 'reui-button-43',
    title: 'Hamburger Toggle',
    spec: /** @type {ButtonPreset} */ ({ label: 'Open menu', tone: 'outline', before: '≡', mode: 'hamburger' }),
  },
  {
    id: 'reui-button-44',
    title: 'Async Action',
    spec: /** @type {ButtonPreset} */ ({ label: 'Validate sample', before: '▶', mode: 'async' }),
  },
  {
    id: 'reui-button-45',
    title: 'Inline Count',
    spec: /** @type {ButtonPreset} */ ({ label: 'Messages', tone: 'outline', mode: 'inline' }),
  },
  {
    id: 'reui-button-46',
    title: 'Status Dot',
    spec: /** @type {ButtonPreset} */ ({ label: 'Deployment', tone: 'outline', mode: 'dot' }),
  },
  {
    id: 'reui-button-47',
    title: 'Status Badge',
    spec: /** @type {ButtonPreset} */ ({ label: 'Updates', mode: 'badge' }),
  },
  {
    id: 'reui-button-48',
    title: 'Notification Badge',
    spec: /** @type {ButtonPreset} */ ({ label: 'Notifications', tone: 'outline', before: '!', mode: 'notification' }),
  },
  {
    id: 'reui-button-49',
    title: 'Go Back',
    spec: /** @type {ButtonPreset} */ ({ label: 'Go back', tone: 'link', before: '←' }),
  },
  {
    id: 'reui-button-50',
    title: 'Animated Go Back',
    spec: /** @type {ButtonPreset} */ ({ label: 'Go back', tone: 'link', before: '←', mode: 'back-motion' }),
  },
  {
    id: 'reui-button-51',
    title: 'Expanding Button',
    spec: /** @type {ButtonPreset} */ ({ label: 'Create item', before: '+', mode: 'expand' }),
  },
  {
    id: 'reui-button-52',
    title: 'Title & Description',
    spec: /** @type {ButtonPreset} */ ({ label: 'Credit card', tone: 'outline', before: '▤', mode: 'description' }),
  },
  {
    id: 'reui-button-53',
    title: 'Sliding Arrow',
    spec: /** @type {ButtonPreset} */ ({ label: 'Continue', after: '→', mode: 'slide' }),
  },
  {
    id: 'reui-button-54',
    title: 'Shortcut Tooltip',
    spec: /** @type {ButtonPreset} */ ({ label: 'Search', tone: 'outline', before: '⌕', mode: 'shortcut-tip' }),
  },
  {
    id: 'reui-button-55',
    title: 'Avatar',
    spec: /** @type {ButtonPreset} */ ({ label: 'Avery Chen', before: 'AC', mode: 'avatar' }),
  },
  {
    id: 'reui-button-56',
    title: 'Outline Avatar',
    spec: /** @type {ButtonPreset} */ ({ label: 'Avery Chen', tone: 'outline', before: 'AC', mode: 'avatar' }),
  },
  {
    id: 'reui-button-57',
    title: 'Small Avatar',
    spec: /** @type {ButtonPreset} */ ({
      label: 'Avery Chen',
      tone: 'primary',
      size: 'sm',
      before: 'AC',
      mode: 'avatar',
    }),
  },
  {
    id: 'reui-button-58',
    title: 'Small Outline Avatar',
    spec: /** @type {ButtonPreset} */ ({
      label: 'Avery Chen',
      tone: 'outline',
      size: 'sm',
      before: 'AC',
      mode: 'avatar',
    }),
  },
  {
    id: 'reui-button-59',
    title: 'Social Login Stack',
    spec: /** @type {ButtonPreset} */ ({ label: 'Sign in', tone: 'outline', mode: 'social-stack' }),
  },
  {
    id: 'reui-button-60',
    title: 'Colored Social Icons',
    spec: /** @type {ButtonPreset} */ ({ label: 'Sign in', tone: 'outline', size: 'sm', mode: 'color-social' }),
  },
  {
    id: 'reui-button-61',
    title: 'Theme Toggle',
    spec: /** @type {ButtonPreset} */ ({ label: 'Switch to light theme', tone: 'outline', before: '☼', mode: 'theme' }),
  },
];
