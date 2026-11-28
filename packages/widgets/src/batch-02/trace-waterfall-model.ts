export type TraceSpan = {
  id: string;
  name: string;
  parentId?: string;
  startMs: number | null;
  durationMs: number | null;
  status?: 'ok' | 'error' | 'unset';
};

type Timing = { kind: 'interval'; startMs: number; durationMs: number } | { kind: 'unavailable' };
type Span = Required<Omit<TraceSpan, 'parentId' | 'startMs' | 'durationMs'>> & {
  parentId: string | null;
  startMs: number | null;
  durationMs: number | null;
  timing: Timing;
};
type Row = Span & { depth: number; parentNote: string | null };

const milliseconds = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= Number.MAX_SAFE_INTEGER;

export function layoutTrace(input: unknown) {
  const byId = new Map<string, Span>();
  let omitted = 0;
  let invalidTiming = 0;
  let endMs: number | null = null;

  for (const item of Array.isArray(input) ? input : []) {
    const record: unknown = item;
    if (
      !record ||
      typeof record !== 'object' ||
      !('id' in record) ||
      typeof record.id !== 'string' ||
      !record.id.trim() ||
      byId.has(record.id) ||
      !('name' in record) ||
      typeof record.name !== 'string' ||
      !record.name.trim()
    ) {
      omitted++;
      continue;
    }
    const start = 'startMs' in record ? record.startMs : null;
    const duration = 'durationMs' in record ? record.durationMs : null;
    const startMs = milliseconds(start) ? start : null;
    const durationMs = milliseconds(duration) ? duration : null;
    const end = startMs !== null && durationMs !== null ? startMs + durationMs : null;
    const usable = end !== null && milliseconds(end);
    if ((start != null && startMs === null) || (duration != null && durationMs === null) || (end !== null && !usable))
      invalidTiming++;
    if (usable) endMs = Math.max(endMs ?? 0, end);

    const status = 'status' in record ? record.status : null;
    byId.set(record.id, {
      id: record.id,
      name: record.name,
      parentId:
        'parentId' in record && typeof record.parentId === 'string' && record.parentId.trim() ? record.parentId : null,
      startMs,
      durationMs,
      status: status === 'ok' || status === 'error' ? status : 'unset',
      timing:
        usable && startMs !== null && durationMs !== null
          ? { kind: 'interval', startMs, durationMs }
          : { kind: 'unavailable' },
    });
  }

  const spans = [...byId.values()].sort((a, b) => (a.startMs ?? Infinity) - (b.startMs ?? Infinity));
  const children = new Map<string, Span[]>();
  const roots: Span[] = [];
  for (const span of spans) {
    if (span.parentId === null || !byId.has(span.parentId)) roots.push(span);
    else {
      const siblings = children.get(span.parentId) ?? [];
      siblings.push(span);
      children.set(span.parentId, siblings);
    }
  }

  const seen = new Set<string>();
  const rows: Row[] = [];
  function walk(root: Span, cycle = false) {
    const stack = [{ span: root, depth: 0 }];
    while (stack.length) {
      const next = stack.pop();
      if (!next || seen.has(next.span.id)) continue;
      const { span, depth } = next;
      seen.add(span.id);
      const parent = span.parentId === null ? null : byId.get(span.parentId);
      const parentNote =
        span.parentId === null
          ? null
          : cycle && depth === 0
            ? `Parent cycle: ${span.parentId}`
            : parent
              ? `Parent: ${parent.name} [${parent.id}]`
              : `Parent not recorded: ${span.parentId}`;
      rows.push({ ...span, depth, parentNote });
      const nested = children.get(span.id) ?? [];
      for (const child of nested.toReversed()) stack.push({ span: child, depth: depth + 1 });
    }
  }
  for (const root of roots) walk(root);
  // Components left after the root walks contain a parent cycle. Cut one incoming
  // link on the cycle for display only; keep the original reference in the row.
  for (const span of spans) {
    if (seen.has(span.id)) continue;
    const chain = new Set<string>();
    let cursor = span;
    while (!chain.has(cursor.id) && cursor.parentId !== null) {
      chain.add(cursor.id);
      const parent = byId.get(cursor.parentId);
      if (!parent) break;
      cursor = parent;
    }
    walk(cursor, true);
  }

  return { rows, endMs, omitted, invalidTiming };
}
