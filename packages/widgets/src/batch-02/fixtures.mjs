export default [
  {
    slug: 'trace-waterfall',
    title: 'Trace waterfall',
    summary: 'See concurrent calls, failed attempts and retry gaps on one millisecond axis.',
    supportFiles: ['trace-waterfall-model.ts'],
    wide: true,
    fixture: {
      traceId: 'sample-report-run',
      spans: [
        { id: 'run', name: 'Compile report', startMs: 0, durationMs: 480, status: 'ok' },
        { id: 'auth', name: 'Authorize request', parentId: 'run', startMs: 0, durationMs: 45, status: 'ok' },
        { id: 'tool', name: 'Read source report', parentId: 'run', startMs: 60, durationMs: 230, status: 'ok' },
        { id: 'first', name: 'Attempt 1', parentId: 'tool', startMs: 60, durationMs: 90, status: 'error' },
        { id: 'retry', name: 'Retry', parentId: 'tool', startMs: 185, durationMs: 105, status: 'ok' },
        { id: 'lookup', name: 'Look up metadata', parentId: 'run', startMs: 80, durationMs: 130, status: 'ok' },
        { id: 'verify', name: 'Validate evidence', parentId: 'run', startMs: 310, durationMs: 100, status: 'ok' },
        { id: 'handoff', name: 'Record handoff', parentId: 'run', startMs: 480, durationMs: 0 },
        { id: 'archive', name: 'Archive acknowledgment', parentId: 'run', startMs: null, durationMs: null },
      ],
    },
  },
  {
    slug: 'context-ledger',
    title: 'Context ledger',
    summary: 'Read actual token allocations and see when a record is incomplete or over its context window.',
    fixture: {
      windowTokens: 16000,
      entries: [
        { name: 'Task instructions', tokens: 1060 },
        { name: 'Conversation history', tokens: 3920 },
        { name: 'Document excerpts', tokens: 6810 },
        { name: 'Images', tokens: 0 },
      ],
      source: 'Run 073 / usage snapshot',
    },
  },
  {
    slug: 'tool-call-transcript',
    title: 'Tool call transcript',
    summary: 'Open recorded tool invocations to inspect inputs, outputs, and elapsed time without re-running anything.',
    fixture: {
      calls: [
        {
          tool: 'read_report',
          status: 'recorded',
          input: '{ "report": "april-summary" }',
          output: '{ "records": 18, "missing": 0 }',
          elapsedMs: 42,
        },
        {
          tool: 'check_statistics',
          status: 'failed',
          input: '{ "source": "may-draft" }',
          output: 'Source not attached. No values were calculated.',
          elapsedMs: 11,
        },
        { tool: 'format_tables', status: 'waiting' },
      ],
    },
  },
  {
    slug: 'handoff-envelope',
    title: 'Handoff envelope',
    summary: 'Show who is handing work to whom, what needs review, and whether a receipt was recorded.',
    fixture: {
      subject: 'April source review',
      from: 'Research desk',
      to: 'Editorial review',
      brief: 'Check the totals and leave unverified fields blank before adding the findings to the brief.',
      receipt: 'received',
      timestamp: '2026-11-27 18:24 UTC',
    },
  },
  {
    slug: 'review-gate',
    title: 'Review gate',
    summary: 'Explain what is blocking a review and how many required checks are already confirmed.',
    fixture: {
      reviewer: 'Editorial desk',
      checks: [
        { label: 'Scope recorded', outcome: 'confirmed' },
        { label: 'Verify figures', outcome: 'pending', note: 'Reviewer not assigned' },
        { label: 'Confirm publication rights', outcome: 'blocked', note: 'Rights statement absent' },
      ],
    },
  },
  {
    slug: 'agent-roster',
    title: 'Agent roster',
    summary: 'Scan worker roles, assignments, and reported states in a compact roster.',
    fixture: {
      snapshot: '18:24 UTC',
      workers: [
        { name: 'Indexer', role: 'Source preparation', state: 'active', assignment: 'Indexing 18 records' },
        { name: 'Reviewer', role: 'Data quality', state: 'waiting', assignment: 'Awaiting the source manifest' },
        { name: 'Writer', role: 'Editorial', state: 'ready' },
      ],
    },
  },
  {
    slug: 'run-checkpoint-trace',
    title: 'Run checkpoint trace',
    summary: 'Read an ordered run history and distinguish passed, active, failed, pending, and skipped steps.',
    fixture: {
      runId: 'run-073',
      checkpoints: [
        { name: 'Read inputs', state: 'passed' },
        { name: 'Normalize heading levels', state: 'passed' },
        { name: 'Validate references', state: 'failed', detail: 'A source link is missing.' },
        { name: 'Prepare export', state: 'skipped', detail: 'Reference validation did not pass.' },
      ],
    },
  },
  {
    slug: 'token-spend',
    title: 'Token spend',
    summary: 'Pair actual token counts with a separate, explicitly reported billing snapshot.',
    fixture: {
      inputTokens: 11200,
      outputTokens: 2510,
      billedUsd: 0.0832,
      budgetUsd: 0.25,
      window: 'Single report draft',
    },
  },
  {
    slug: 'model-benchmark',
    title: 'Model benchmark',
    summary: 'Compare same-suite measurements while keeping missing latency distinct from measured zero.',
    fixture: {
      suite: 'Reference extraction / v2',
      models: [
        { name: 'Atlas small', score: 92.5, latencyMs: 140 },
        { name: 'Juniper', score: 90, latencyMs: 0 },
        { name: 'Meridian', score: 92.5, latencyMs: null },
      ],
    },
  },
  {
    slug: 'prompt-revision',
    title: 'Prompt revision',
    summary: 'Read a line-level prompt revision with the reason for the change and explicit version labels.',
    fixture: {
      previous: 'v06',
      candidate: 'v07',
      reason: 'Make missing evidence visible rather than filling in a value.',
      lines: [
        { kind: 'context', text: 'Use the attached report.', number: 1 },
        { kind: 'remove', text: 'Estimate fields that are absent.', number: 2 },
        { kind: 'add', text: 'Label absent values Not reported.', number: 2 },
      ],
    },
  },
  {
    slug: 'evidence-manifest',
    title: 'Evidence manifest',
    summary: 'Locate supporting records and distinguish included, missing, and intentionally withheld items.',
    fixture: {
      caseId: 'Report 073',
      items: [
        { ref: 'REF-01', name: 'Source ledger', origin: 'Editorial review', state: 'included' },
        {
          ref: 'REF-02',
          name: 'Acquisition notes',
          origin: 'Field archive',
          state: 'missing',
          note: 'Not attached to this run.',
        },
        { ref: 'REF-03', name: 'Internal comments', origin: 'Review workspace', state: 'withheld' },
      ],
    },
  },
];
