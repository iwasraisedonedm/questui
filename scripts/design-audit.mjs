const rules = {
  radius: ['warning', 'Use square geometry; keep documented shape exceptions narrowly scoped.'],
  'literal-color': ['warning', 'Use a semantic terminal color token.'],
  'arbitrary-spacing': ['warning', 'Use shared spacing or density tokens.'],
  'empty-control': ['warning', 'Provide visible text or an accessible name and check it in a browser.'],
  'hidden-focus': ['warning', 'Keep decorative aria-hidden content out of the tab order.'],
  'empty-state': ['warning', 'Expose an understandable status or state message.'],
  'frame-recipe': [
    'error',
    'Restore the canonical 6px double workspace, 1.5px single region and 1px single widget recipes.',
  ],
};

// The graphic is not frame chrome and is hidden from assistive technology.
// Both the rule and the actual source line must match; no wildcard suppressions.
const exceptions = [
  {
    path: 'packages/ui/src/components/Spinner.astro',
    rule: 'radius',
    value: 'rounded-full',
    count: 1,
    when: /class:list=.*\btui-spinner rounded-full\b/,
    reason: 'The opt-in circle glyph is decorative, not a rounded frame or control.',
  },
  {
    path: 'packages/ui/src/components.css',
    rule: 'literal-color',
    value: '#0009',
    count: 1,
    when: /tui-dialog::backdrop, \.tui-drawer::backdrop \{ background: #0009; \}/,
    reason: 'Fixed translucent modal scrim, not an opaque palette role or text.',
  },
  {
    path: 'packages/widgets/src/batch-03/anomaly-review.astro',
    rule: 'arbitrary-spacing',
    value: 'ms-[2ch]',
    count: 1,
    when: /<dl class="ms-\[2ch\] grid grid-cols-2 gap-2 pb-2 text-sm tabular-nums">/,
    reason: 'Intentional two-character indent for expanded observations, following the cell rhythm.',
  },
  {
    path: 'packages/widgets/src/batch-03/forecast-band.astro',
    rule: 'arbitrary-spacing',
    value: 'px-[1ch]',
    count: 1,
    when: /<div class="px-\[1ch\]" aria-hidden="true">/,
    reason: 'Intentional one-character inset for the decorative range graphic.',
  },
  {
    path: 'apps/docs/src/pages/playground/[component].astro',
    rule: 'arbitrary-spacing',
    value: 'p-[var(--tui-density-pad)]',
    count: 1,
    when: /class="tui-frame tui-flow bg-terminal-bg p-\[var\(--tui-density-pad\)\]" data-playground-preview/,
    reason: 'Uses the canonical density padding token, not a literal spacing value.',
  },
  {
    path: 'apps/docs/src/pages/playground/[component].astro',
    rule: 'empty-state',
    value: '<p class="tui-type-meta" data-playground-copy-status role="status"></p>',
    count: 1,
    when: /<p class="tui-type-meta" data-playground-copy-status role="status"><\/p>/,
    reason: 'The copy announcement is intentionally silent until the user triggers copying.',
  },
  {
    path: 'apps/docs/src/components/operations/OperationsConsole.astro',
    rule: 'empty-state',
    value: '<p class="sr-only" role="status" data-selection-status></p>',
    count: 1,
    when: /<p class="sr-only" role="status" data-selection-status><\/p>/,
    reason: 'Announces updated service details on selection; it starts silent by design.',
  },
  {
    path: 'apps/docs/src/components/operations/OperationsConsole.astro',
    rule: 'empty-state',
    value: '<p role="status" data-action-status></p>',
    count: 1,
    when: /<p role="status" data-action-status><\/p>/,
    reason: 'Announces the result of an explicit simulation; it starts silent before any action.',
  },
];
for (const [name, value] of [
  ['CodeBlock.astro', '<span class="sr-only" role="status" aria-live="polite" data-tui-copy-status></span>'],
  ['CodeSnippet.astro', '<p role="status" class="px-2 text-xs text-terminal-muted"></p>'],
  [
    'ComboBox.astro',
    '<p class="tui-combobox__empty" role="status" aria-live="polite" data-tui-combobox-empty hidden></p>',
  ],
  ['Autocomplete.astro', '<span class="sr-only" data-suggest-status role="status"></span>'],
  ['Carousel.astro', '<span class="tui-carousel-announcement" role="status" data-status></span>'],
  ['CommandPalette.astro', '<p role="status" data-status class="tui-nav-muted"></p>'],
  ['DateRangePicker.astro', '<p data-range-status role="status" class="mt-1 text-xs text-terminal-danger"></p>'],
  ['Dropzone.astro', '<p role="status" class="mt-2 text-xs text-terminal-muted"></p>'],
  ['NotificationCenter.astro', '<p data-status role="status" class="sr-only"></p>'],
  ['ToastStack.astro', '<p role="status" class="sr-only" data-toast-stack-status></p>'],
  ['TimeRangePicker.astro', '<p data-range-status role="status" class="mt-1 text-xs text-terminal-danger"></p>'],
])
  exceptions.push({
    path: 'packages/ui/src/components/' + name,
    rule: 'empty-state',
    value,
    count: 1,
    when: { test: (line) => line.includes(value) },
    reason: 'This live region is intentionally silent until its interaction or empty state is reached.',
  });

function add(source, path, rule, offset, value, fix) {
  const line = source.slice(0, offset).split('\n').length;
  const [severity, remediation] = rules[rule];
  return { layer: 'static', path, line, rule, severity, value, remediation, ...(fix ? { fix } : {}) };
}

export function scanDesignSource(path, original, squareTokens = new Set(), allow = exceptions) {
  // Remove comments/frontmatter without moving source offsets. Exclude raw scripts
  // from heuristic markup scanning; client-generated UI needs runtime verification.
  const blank = (value) => value.replace(/[^\n]/g, ' ');
  const source = original
    .replace(/^---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?=\r?\n|$)/, blank)
    .replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|<script\b[^>]*>[\s\S]*?<\/script>/gi, blank);
  const findings = [];
  const note = (rule, offset, value, fix) => findings.push(add(original, path, rule, offset, value, fix));
  const utilities = [
    ['radius', /^(?:[A-Za-z0-9_-]+:)*!?rounded(?:-(?!none$)[\w-]+|\[[^\]]+\])?(?:!)?$/],
    ['literal-color', /^(?:[A-Za-z0-9_-]+:)*(?:bg|text|border|fill|stroke)-\[#(?:[0-9a-f]{3,8})\]$/i],
    ['arbitrary-spacing', /^(?:[A-Za-z0-9_-]+:)*(?:p[trblxyse]?|m[trblxyse]?|gap(?:-[xy])?)-\[[^\]]+\]$/],
  ];
  for (const attr of source.matchAll(
    /(?<![\w:-])class\s*=\s*(["'])([^"'<>]*)\1|(?<![\w:-])class:list\s*=\{[^\r\n]*/g,
  )) {
    const plain = Boolean(attr[1]);
    const strings = plain ? [attr] : [...attr[0].matchAll(/(["'])([^"'<>]*)\1/g)];
    for (const str of strings) {
      const start = attr.index + (plain ? attr[0].indexOf(attr[1]) : str.index) + 1;
      for (const token of str[2].matchAll(/\S+/g)) {
        const value = token[0],
          offset = start + token.index;
        for (const [rule, regex] of utilities)
          if (regex.test(value)) {
            // Only propose an exact plain class replacement, not expressions or variants.
            const fix =
              plain && rule === 'radius' && /^rounded(?:-(?:sm|md|lg|xl|[2-4]xl|full))?$/.test(value)
                ? { offset, before: value, after: 'rounded-none' }
                : undefined;
            note(rule, offset, value, fix);
          }
      }
    }
  }
  const cssFragments = path.endsWith('.css')
    ? [{ 0: source, index: 0 }]
    : [...source.matchAll(/<style\b[^>]*>[\s\S]*?<\/style>/gi)];
  for (const fragment of cssFragments) {
    for (const m of fragment[0].matchAll(
      /\bborder-(?:radius|(?:top|bottom)-(?:left|right)-radius|(?:start|end)-(?:start|end)-radius)\s*:\s*([^;}\r\n]+)/g,
    )) {
      const value = m[1].trim();
      const raw = value.replace(/\s*!important$/, '');
      if (!/^0(?:px|rem|em|%)?$/.test(raw) && !squareTokens.has(raw)) note('radius', fragment.index + m.index, value);
    }
    for (const m of fragment[0].matchAll(
      /(?:^|[;{])\s*(?:color|background(?:-color)?|border(?:-[\w-]+)?|fill|stroke)\s*:\s*[^;}\r\n]*?(#[\da-f]{3,8})\b/gim,
    )) {
      note('literal-color', fragment.index + m.index + m[0].lastIndexOf(m[1]), m[1]);
    }
  }
  for (const m of source.matchAll(/<(button|a)\b([^<>{}]*)>\s*<\/\1>/gi)) {
    if (
      !/\b(?:aria-label|aria-labelledby|title)\s*=\s*["'][^"']*\S[^"']*["']/i.test(m[2]) &&
      (m[1] === 'button' || /\bhref\s*=/i.test(m[2]))
    )
      note('empty-control', m.index, m[1]);
  }
  for (const m of source.matchAll(/<[a-z][\w-]*\b[^<>{}]*(?:\/>|>)/g)) {
    if (
      /\baria-hidden\s*=\s*["']true["']/i.test(m[0]) &&
      (/\btabindex\s*=\s*["'](?:0|[1-9]\d*)["']/i.test(m[0]) ||
        (/^<(?:button|select|textarea|summary)\b/.test(m[0]) && !/\bdisabled\b/.test(m[0])) ||
        (/^<a\b/.test(m[0]) && /\bhref\s*=/.test(m[0])))
    )
      note('hidden-focus', m.index, m[0]);
  }
  for (const m of source.matchAll(
    /<([a-z][\w-]*)\b([^<>{}]*\brole\s*=\s*["'](?:alert|status)["'][^<>{}]*)>\s*<\/\1>/gi,
  )) {
    if (!/\b(?:id|aria-label|aria-labelledby)\s*=/.test(m[2])) note('empty-state', m.index, m[0]);
  }
  const seen = new Map();
  return findings
    .map((finding) => {
      const record = allow.find(
        (e) =>
          e.path === path &&
          e.rule === finding.rule &&
          e.value === finding.value &&
          e.reason.trim() &&
          e.when.test(original.split('\n')[finding.line - 1]),
      );
      if (!record) return finding;
      const count = (seen.get(record) ?? 0) + 1;
      seen.set(record, count);
      return count <= record.count
        ? { ...finding, severity: 'exception', reason: record.reason, fix: undefined }
        : finding;
    })
    .sort((a, b) => a.line - b.line || a.rule.localeCompare(b.rule));
}

export function checkFrameRecipe(source, path, resolvedValues) {
  const requirements = [
    ['.tui-frame', 'border', '--tui-semantic-border-normal', '1px', ' solid '],
    ['.tui-frame--workspace', 'border', '--tui-semantic-border-workspace-rail', '2px', ' solid '],
    ['.tui-frame--workspace::before', 'border', '--tui-semantic-border-workspace-rail', '2px', ' solid '],
    ['.tui-frame--workspace::before', 'inset', '--tui-semantic-border-workspace-gap', '2px', ''],
    ['.tui-frame--region', 'border', '--tui-semantic-border-region', '1.5px', ' solid '],
  ];
  const findings =
    resolvedValues['--tui-semantic-border-workspace'] === '6px'
      ? []
      : [add(source, path, 'frame-recipe', 0, 'The workspace footprint token must be 6px')];
  return findings.concat(
    requirements.flatMap(([selector, property, token, expected, suffix]) => {
      const escaped = selector.replace('.', '\\.');
      const block = new RegExp('(?:^|[{}])\\s*' + escaped + '\\s*\\{([^{}]*)\\}', 'm').exec(source);
      const declaration = block && new RegExp('(?:^|;)\\s*' + property + '\\s*:\\s*([^;]+)').exec(block[1]);
      const value = declaration?.[1]?.trim() ?? '';
      const ref = 'var(' + token + ')';
      return resolvedValues[token] === expected && (suffix ? value.startsWith(ref + suffix) : value === ref)
        ? []
        : [add(source, path, 'frame-recipe', block?.index ?? 0, selector + ' / ' + property + ' expects ' + expected)];
    }),
  );
}

export function proposeDesignRepair(source, findings) {
  const fixes = findings
    .map((finding) => finding.fix)
    .filter(Boolean)
    .sort((a, b) => b.offset - a.offset);
  for (const { offset, before, after } of fixes) {
    if (source.slice(offset, offset + before.length) !== before)
      throw new Error('Source changed since audit; rerun the check.');
    source = source.slice(0, offset) + after + source.slice(offset + before.length);
  }
  return source;
}
