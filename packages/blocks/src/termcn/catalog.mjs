export const termcnRecipes = [
  {
    slug:'ai-session', resource:'termcn-ai-session', title:'AI Session Workbench', section:'New composition',
    description:'Native chat, model selection, bounded streaming, diff review, tool approval and token readouts with local data.',
    source:'https://www.termcn.dev/llms.txt',
  },
  {
    slug:'wall-clock', resource:'termcn-wall-clock', title:'Wall Clock', section:'Standalone patterns',
    description:'Live browser clock with explicit time-zone selection and a static fallback.',
    source:'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/clock-demo.tsx',
  },
  {
    slug:'recoverable-read', resource:'termcn-recoverable-read', title:'Recoverable Read', section:'Standalone patterns',
    description:'Two-attempt local fixture read with an explicit retry, result, and reset.',
    source:'https://github.com/shadcn-labs/termcn/blob/5a02dae79542add57ba392d2b51785138d0c3b6e/apps/web/examples/ink/error-retry-demo.tsx',
  },
];
