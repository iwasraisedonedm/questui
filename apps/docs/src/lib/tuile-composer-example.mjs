/** @satisfies {Omit<import('astro/types').ComponentProps<typeof import('../../../../packages/blocks/src/TuileComposerDesk.astro').default>, 'title' | 'description' | 'preset'>} */
export const tuileComposerExample = {
  commands: [
    { value: 'review', label: 'review', detail: 'Draft a review for the changes', group: 'Inspect' },
    { value: 'summarize', label: 'summarize', detail: 'Summarize the current session', group: 'Read' },
    { value: 'plan', label: 'plan', detail: 'Outline the next steps', group: 'Read' },
  ],
  mentions: [
    { value: 'src/console.astro', label: 'src/console.astro', detail: 'Primary view', group: 'Recent file' },
    { value: 'composeDraft', label: 'composeDraft()', detail: 'Draft formatter', group: 'Symbol' },
    { value: 'reviewer', label: 'reviewer', detail: 'Review assistant', group: 'Agent' },
  ],
  attachments: [
    { id: 'spec', text: 'console-spec.md', detail: 'File · 4 KB' },
    { id: 'review', text: 'layout notes', detail: 'Snippet · 8 lines' },
  ],
  queue: [
    { id: 'checks', text: 'Summarize the completed checks.', detail: 'Queued 2 minutes ago' },
    { id: 'risks', text: 'List open review risks.', detail: 'Queued 5 minutes ago' },
  ],
  suggestions: ['Explain the diff', 'Draft a checklist', 'Summarize the review'],
  status: {
    mode: 'Plan',
    model: 'Review model',
    branch: 'feature/composer',
    tokens: 1350,
    cost: 0,
    context: 0.31,
    queued: 2,
  },
  question: {
    text: 'What should the review cover?',
    options: [
      { value: 'diff', label: 'Show the diff', detail: 'Review changes before drafting next steps.' },
      { value: 'summary', label: 'Summarize first', detail: 'Start with a short overview.' },
    ],
    recommended: 'diff',
  },
  plan: [
    {
      label: 'Foundation',
      tasks: [
        { label: 'Read the design contract', state: 'Done' },
        { label: 'Check registry inputs', state: 'Done' },
      ],
    },
    {
      label: 'Review',
      tasks: [
        { label: 'Check keyboard behavior', state: 'In progress' },
        { label: 'Review narrow layout', state: 'Pending' },
      ],
    },
  ],
  prompt: '',
};
