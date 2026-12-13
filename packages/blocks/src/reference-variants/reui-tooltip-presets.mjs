/** @type {Array<[string,string]>} */
const tooltips = [
  ['Basic', 'basic'],
  ['Placements', 'sides'],
  ['Icon Trigger', 'info'],
  ['Keyboard Shortcut', 'shortcut'],
  ['Bell With Count', 'notificationPanel'],
  ['Status Badges', 'status'],
  ['Verified Domain', 'domain'],
  ['Toolbar Actions', 'toolbar'],
  ['Warning', 'warning'],
  ['Upgrade Prompt', 'upgrade'],
  ['Avatar Role Badge', 'role'],
  ['Disabled Button', 'disabled'],
  ['Online Status', 'online'],
  ['File Info', 'file'],
  ['Label Badges', 'labels'],
  ['Unread Bell', 'unreadPanel'],
];
export const reuiTooltipRecipes = tooltips.map(([title, mode], i) => ({
  id: 'reui-tooltip-' + (i + 1),
  title,
  spec: { mode },
}));
