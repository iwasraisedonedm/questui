import { uiableBatchThree } from './reference-uiable-batch-three.mjs';
import { uiableBatchTwo } from './reference-uiable-batch-two.mjs';
import { foundations } from './reference-foundations.mjs';

export const patternAssetRoot = '/catalog-visuals/reference-patterns/';

/** @typedef {{id: string, title: string, description?: string, source: string, sourceId?: string, reference?: string, registry: string[], family?: string}} Pattern */
/** @type {Pattern[]} */
const basePatterns = [
  { id: 'accordion-independent', title: 'Independent disclosures', source: '9ui', description: 'Keep two answers open for comparison.', registry: ['accordion'] },
  { id: 'accordion-exclusive', title: 'Exclusive disclosure group', source: '9ui', description: 'Open one answer at a time without script.', registry: ['accordion'] },
  { id: 'accordion-disabled', title: 'Unavailable disclosure', source: '9ui', description: 'Show a locked row and its reason without offering an inactive control.', registry: ['accordion'] },
  { id: 'actions-horizontal', title: 'Horizontal actions', source: 'UIAble', description: 'Place related destinations along one shared seam.', registry: ['button-group', 'button'] },
  { id: 'actions-vertical', title: 'Vertical action rail', source: 'UIAble', description: 'Stack related actions without changing focus order.', registry: ['button-group', 'button'] },
  { id: 'actions-icons', title: 'Icon-only actions', source: 'UIAble', description: 'Use compact symbols with explicit accessible names.', registry: ['button-group', 'button'] },
  { id: 'actions-single-selection', title: 'Single selection', source: 'UIAble', description: 'Use native radio behavior with a connected visual treatment.', registry: ['segmented-control'] },
  { id: 'actions-split', title: 'Split action and disclosure', source: 'UIAble', description: 'Run the primary action directly or disclose the alternatives.', registry: ['button-group', 'button', 'menu'] },
  ...[
    ['button-default', 'Primary button', 'Emphasize the default local destination.'],
    ['button-sizes', 'Button size scale', 'Compare small, medium and large controls.'],
    ['button-leading-icon', 'Button with leading icon', 'Pair a decorative dimension glyph with a visible label.'],
    ['button-secondary', 'Secondary button', 'Show a quieter action using the panel surface.'],
    ['button-outline', 'Outline button', 'Use an outlined alternative on the base surface.'],
    ['button-quiet', 'Quiet button', 'Adapt the ghost treatment without giving up hover and focus.'],
    ['button-inline-link', 'Inline action link', 'Use a real link when the action navigates.'],
    ['button-danger', 'Destructive button', 'Send users to an explicit confirmation, not a destructive action.'],
    ['button-pending', 'Pending button', 'Show readable progress text and prevent repeated activation.'],
  ].map(([id, title, description]) => ({ id, title, description, source: '9ui', registry: id === 'button-pending' ? ['button','spinner'] : ['button'] })),
  ...[
    ['alert-default', 'Default alert', 'Orient the user without requiring action.'],
    ['alert-info', 'Informational alert', 'Explain dry-run behavior in plain text.'],
    ['alert-success', 'Success alert', 'Confirm the run outcome using color and text.'],
    ['alert-warning', 'Warning alert', 'Call attention to a low retry budget without relying on color.'],
    ['alert-danger', 'Danger alert', 'Explain a failed run and the next safe step.'],
  ].map(([id, title, description]) => ({ id, title, description, source: '9ui', registry: ['alert'] })),
  { id: 'button-icon-only', title: 'Outline icon button', source: '9ui', sourceId: 'button-icon-demo', reference: 'https://www.9ui.dev/docs/components/button', description: 'Give the icon-only action an explicit accessible name.', registry: ['button'] },
  { id: 'alert-with-action', title: 'Connection alert with retry', source: '9ui', sourceId: 'alert-with-action-demo', reference: 'https://www.9ui.dev/docs/components/alert#with-action', description: 'Retry a failed connection check without leaving the notice.', registry: ['alert', 'button'] },
  { id: 'dialog-nested', title: 'Nested profile dialogs', source: '9ui', sourceId: 'dialog-nested-demo', reference: 'https://www.9ui.dev/docs/components/dialog#nested-dialogs', description: 'Open a profile, then edit it in a second modal that returns focus to the profile.', registry: ['dialog', 'avatar', 'button'] },
  { id: 'dialog-details', title: 'Details dialog', source: '9ui', description: 'Inspect a local run in a named modal and return to the trigger.', registry: ['dialog','button'] },
  { id: 'alert-dialog-destructive', title: 'Destructive confirmation', source: '9ui', description: 'Contrast explicit cancel and discard choices. Focus begins on Cancel.', registry: ['dialog','button'] },
  ...[
    ['panes-inline', 'Range-controlled horizontal split', 'The canonical two-column layout, with a native range and stacked reading order at narrow widths.'],
    ['panes-block', 'Vertical split', 'Adjust the summary height with the divider grip or native range. Both regions stay readable.'],
    ['panes-nested', 'Nested two-axis split', 'Resize the service index independently of the queue summary. At narrow widths the outer split stacks while the inner height remains adjustable.'],
    ['panes-handle', 'Sidebar split with grip', 'Drag the visible seam or click the labeled range track to adjust the sidebar.'],
  ].map(([id, title, description]) => ({ id, title, description, source: '9ui', registry: ['resizable-pane'] })),
  ...foundations,
  ...uiableBatchTwo,
  ...uiableBatchThree,
];

/** @type {Record<string, [string, string]>} */
const reused9ui = {
  'accordion-independent': ['accordion', 'accordion-multiple-demo'],
  'accordion-exclusive': ['accordion', 'accordion-demo'],
  'button-default': ['button', 'button-demo'],
  'button-sizes': ['button', 'button-sizes-demo'],
  'button-secondary': ['button', 'button-secondary-demo'],
  'button-outline': ['button', 'button-outline-demo'],
  'button-quiet': ['button', 'button-ghost-demo'],
  'button-inline-link': ['button', 'button-link-demo'],
  'button-danger': ['button', 'button-destructive-demo'],
  'button-pending': ['button', 'button-loading-demo'],
  'alert-default': ['alert', 'alert-demo'],
  'alert-info': ['alert', 'alert-info-demo'],
  'alert-success': ['alert', 'alert-success-demo'],
  'alert-warning': ['alert', 'alert-warning-demo'],
  'alert-danger': ['alert', 'alert-danger-demo'],
  'dialog-details': ['dialog', 'dialog-demo'],
  'alert-dialog-destructive': ['alert-dialog', 'alert-dialog-demo'],
  'panes-nested': ['resizable', 'resizable-demo'],
  'panes-block': ['resizable', 'resizable-vertical-demo'],
  'panes-handle': ['resizable', 'resizable-with-handle-demo'],
};

export const patterns = basePatterns.map(pattern => {
  const match = reused9ui[pattern.id];
  return match
    ? { ...pattern, sourceId: match[1], reference: 'https://www.9ui.dev/docs/components/' + match[0] }
    : pattern;
});
