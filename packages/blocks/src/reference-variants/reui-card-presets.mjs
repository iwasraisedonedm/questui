/** @typedef {{title:string;description:string;mode:string;action?:string}} Spec */
/** @type {Array<[string,Spec]>} */
const cards = [
  [
    'Basic',
    {
      title: 'Default card',
      description: 'A short description and a sample card body.',
      mode: 'basic',
      action: 'View details',
    },
  ],
  [
    'Bordered Header',
    { title: 'Header with border', description: 'The header and content are separated by a rule.', mode: 'header' },
  ],
  [
    'Border Separation',
    {
      title: 'Separated card',
      description: 'Independent actions above and below the content.',
      mode: 'separate',
      action: 'View record',
    },
  ],
  [
    'Header & Footer',
    {
      title: 'Header and footer',
      description: 'A card with a clearly separated action bar.',
      mode: 'footer',
      action: 'Open details',
    },
  ],
  [
    'Link Action',
    {
      title: 'Need help with a claim?',
      description: 'Read the local help specimen for this card.',
      mode: 'link',
      action: 'Read claim help',
    },
  ],
  [
    'Dropdown Menu',
    {
      title: 'Claim support',
      description: 'Choose a local support action from the card menu.',
      mode: 'menu',
      action: 'View assigned contact',
    },
  ],
  [
    'Inset Image',
    {
      title: 'Workspace guide',
      description: 'An inset media preview with an adjacent description.',
      mode: 'inset',
      action: 'Read guide',
    },
  ],
  [
    'Image Hover Zoom',
    { title: 'Media hover preview', description: 'The illustration scales on hover or keyboard focus.', mode: 'zoom' },
  ],
  [
    'Full Image',
    {
      title: 'Field notes',
      description: 'Edge-to-edge media above the specimen metadata.',
      mode: 'full',
      action: 'View article',
    },
  ],
  [
    'Image Shadow Fade',
    {
      title: 'After-hours dispatch',
      description: 'A square caption band stays legible over the media.',
      mode: 'overlay',
      action: 'Read dispatch',
    },
  ],
  [
    'Stacked Depth',
    {
      title: 'Stacked card',
      description: 'Nested square seams imply stacked sheets without shadows.',
      mode: 'stack',
      action: 'View top card',
    },
  ],
  [
    'Login Form',
    { title: 'Sign in example', description: 'Local validation only. Do not enter a real password.', mode: 'login' },
  ],
  [
    'Billing Usage',
    {
      title: '3 days remaining in cycle',
      description: 'Usage measurement for a sample plan.',
      mode: 'billing',
      action: 'View sample plan',
    },
  ],
  [
    'Deployment Status',
    { title: 'Deployment status', description: 'Inspect the sample build and validation state.', mode: 'deploy' },
  ],
  [
    'Stat Trend',
    { title: 'Weekly volume', description: 'Seven sample observations with their values in text.', mode: 'trend' },
  ],
  [
    'Badge & Actions',
    {
      title: 'Workspace review',
      description: 'A status badge, sample team members and a local action.',
      mode: 'badge',
      action: 'View review',
    },
  ],
  [
    'Icon & Link',
    {
      title: 'Developer guide',
      description: 'Find the local guide and reference anchors.',
      mode: 'icon',
      action: 'Open guide',
    },
  ],
  [
    'Label & Link',
    {
      title: 'Interface release notes',
      description: 'A label and a real link to a sample destination.',
      mode: 'label',
      action: 'Read release notes',
    },
  ],
];
export const reuiCardRecipes = cards.map(([title, spec], i) => ({ id: 'reui-card-' + (i + 1), title, spec }));
