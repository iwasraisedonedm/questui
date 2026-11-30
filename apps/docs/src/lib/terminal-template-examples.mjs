export const terminalTemplateExamples = {
  shell: {
    eyebrow: 'WORKSPACE / 07',
    message: 'Read the last captured signal',
    lines: ['[ OK ] Index opened', '[ -- ] Archive ready for review', '[ !! ] Relay not reachable'],
    commands: [
      {
        label: 'Open the captured manifest',
        command: 'inspect volumes',
        detail: 'A recorded snapshot, not a system command.',
        output: ['index   available', 'archive read-only', 'relay   unavailable'],
      },
      {
        label: 'Read the recovery snapshot',
        command: 'inspect recovery',
        output: ['capture checks · 68 / 100', 'relay inspection · queued'],
      },
    ],
  },
  outline: {
    items: [
      {
        label: '01 / Intake',
        detail: 'Before the work starts',
        children: [{ label: 'Review the brief' }, { label: 'Confirm source files' }],
      },
      {
        label: '02 / Review',
        detail: 'Before a handoff',
        children: [{ label: 'Reconcile records' }, { label: 'Link the evidence' }],
      },
    ],
  },
  help: {
    commands: [
      {
        label: 'List the recorded volumes',
        command: 'inspect volumes',
        detail: 'Shows the names, states, and captured count.',
      },
      {
        label: 'Inspect queued checks',
        command: 'inspect recovery',
        detail: 'Distinguishes measured progress from a queued item.',
      },
      {
        label: 'Find the install ID',
        command: 'tui search "operator session"',
        detail: 'Run only in an authorized provider checkout.',
      },
    ],
  },
  info: {
    items: [
      {
        label: 'Build scope',
        detail: 'Local fixture',
        children: [
          { label: 'Provider', detail: 'Astro source' },
          { label: 'Mode', detail: 'Read-only' },
        ],
      },
      { label: 'Surface', detail: 'Tokyo Night' },
      { label: 'Data', detail: 'No connected services' },
    ],
  },
  access: {
    eyebrow: 'REVIEW / ACCESS',
    message: 'Choose an access route',
    items: [
      {
        label: 'Open the existing session-access block',
        href: '/blocks/session-access/',
        detail: 'View its caller-owned options.',
      },
      {
        label: 'Read operator notes',
        href: '/blocks/operator-session/',
        detail: 'Open the read-only recorded session.',
      },
    ],
  },
  setup: {
    eyebrow: 'WORKSPACE / SETUP',
    message: 'Prepare a source-owned console',
    choices: {
      legend: 'Select example features',
      options: [
        { value: 'types', label: 'Typed configuration', description: 'Keep caller data explicit.', checked: true },
        { value: 'keys', label: 'Keyboard verification', description: 'Inspect focus and native interaction.' },
        { value: 'compact', label: 'Compact density', description: 'Use the existing compact token preset.' },
      ],
    },
    items: [
      { label: 'Review the provider pin', detail: 'Dependency and theme source are known.', state: 'done' },
      { label: 'Verify the install plan', detail: 'Review which files the consumer will own.', state: 'next' },
      { label: 'Verify layout and focus', detail: 'Run after the planned source change.', state: 'later' },
    ],
  },
  splash: {
    eyebrow: 'TERMINAL / STARTUP',
    message: 'Workspace ready for inspection',
    lines: ['MODE · offline fixture', 'STATE · no startup work is executed'],
  },
  usage: {
    readings: [
      { label: 'Capture checks', value: 68, goal: 100, values: [18, 22, 36, 53, 68] },
      { label: 'Archive capacity', value: 32, goal: 64, values: [12, 16, 20, 27, 32] },
    ],
  },
  welcome: {
    identity: { mark: 'TUI', version: 'SOURCE EDITION' },
    eyebrow: 'WORKSPACE / ORIENTATION',
    message: 'Start with the scope of your session',
    lines: ['Read one task before opening the workspace.', 'The sample links lead to static documentation.'],
    items: [
      { label: 'Terminal study', href: '/terminal-study/' },
      { label: 'Diagram atlas', href: '/widgets/diagram-atlas/' },
    ],
  },
};
