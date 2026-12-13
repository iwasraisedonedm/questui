/** @type {Record<string,Array<[string,string]>>} */
const families = {
  'alert-dialog': [
    ['Basic', 'confirm'],
    ['Small Size', 'small'],
    ['With Icon', 'icon'],
    ['Small With Icon', 'smallIcon'],
    ['Destructive Delete', 'delete'],
    ['Nested In Dialog', 'nested'],
    ['Success Notice', 'success'],
    ['Account Deactivation', 'deactivate'],
    ['Unsaved Changes', 'unsaved'],
    ['E-Ticket Receipt', 'receipt'],
    ['System Update', 'update'],
    ['Billing Warning', 'billing'],
    ['Logout Confirmation', 'logout'],
    ['Security Audit', 'audit'],
  ],
  dialog: [
    ['Basic', 'profile'],
    ['Scrollable Content', 'scroll'],
    ['Sticky Footer', 'sticky'],
    ['No Close Button', 'noClose'],
    ['Custom Close Button', 'customClose'],
    ['Full-Screen', 'full'],
    ['Destructive Confirmation', 'destructive'],
    ['Cookie Consent', 'cookies'],
    ['Keyboard Shortcuts', 'keys'],
    ['Full Width Button', 'wide'],
  ],
  drawer: [
    ['Scrollable Content', 'scroll'],
    ['Right Side', 'right'],
    ['Left Side', 'left'],
    ['Top Side', 'top'],
    ['All Sides', 'sides'],
  ],
  sheet: [
    ['Profile Editor', 'profile'],
    ['No Close Button', 'noClose'],
    ['Any Side', 'sides'],
    ['Scrollable Content', 'scroll'],
  ],
};
export const reuiOverlayRecipes = Object.entries(families).flatMap(([family, entries]) =>
  entries.map(([title, mode], i) => ({ id: 'reui-' + family + '-' + (i + 1), title, spec: { mode, family } })),
);
