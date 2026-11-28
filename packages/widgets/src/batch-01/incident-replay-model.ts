export type IncidentReplayData = {
  incidentId?: string;
  window: { startMs: number; endMs: number };
  events: readonly { id: string; atMs: number; label: string; kind: 'deploy' | 'alert' }[];
  samples: readonly { atMs: number; latencyP95Ms: number | null; errorRatePct: number | null }[];
};

type Event = IncidentReplayData['events'][number];
type Sample = IncidentReplayData['samples'][number];
type Replay = {
  startMs: number;
  endMs: number;
  events: Event[];
  samples: Sample[];
  omitted: number;
  invalidReadings: number;
  latencyMax: number;
  errorMax: number;
};

const utcTimestamp = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && Math.abs(value) <= 8.64e15;
const reading = (value: unknown, limit: number): number | null =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= limit ? value : null;
const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

export function normalizeIncidentReplay(input: unknown): Replay | null {
  if (!isRecord(input) || !isRecord(input.window)) return null;
  const { startMs, endMs } = input.window;
  if (!utcTimestamp(startMs) || !utcTimestamp(endMs) || endMs <= startMs || !Number.isSafeInteger(endMs - startMs))
    return null;
  const inWindow = (at: unknown): at is number => utcTimestamp(at) && at >= startMs && at <= endMs;
  let omitted = 0;
  let invalidReadings = 0;
  const events = new Map<string, Event>();
  for (const entry of Array.isArray(input.events) ? input.events : []) {
    if (
      !isRecord(entry) ||
      typeof entry.id !== 'string' ||
      !entry.id.trim() ||
      events.has(entry.id) ||
      typeof entry.label !== 'string' ||
      !entry.label.trim() ||
      (entry.kind !== 'deploy' && entry.kind !== 'alert') ||
      !inWindow(entry.atMs)
    ) {
      omitted++;
      continue;
    }
    events.set(entry.id, { id: entry.id, atMs: entry.atMs, label: entry.label, kind: entry.kind });
  }
  const samples = new Map<number, Sample>();
  let latencyMax = 0;
  let errorMax = 0;
  for (const entry of Array.isArray(input.samples) ? input.samples : []) {
    if (!isRecord(entry) || !inWindow(entry.atMs) || samples.has(entry.atMs)) {
      omitted++;
      continue;
    }
    const latencyP95Ms = reading(entry.latencyP95Ms, Number.MAX_SAFE_INTEGER);
    const errorRatePct = reading(entry.errorRatePct, 100);
    if (entry.latencyP95Ms != null && latencyP95Ms === null) invalidReadings++;
    if (entry.errorRatePct != null && errorRatePct === null) invalidReadings++;
    latencyMax = Math.max(latencyMax, latencyP95Ms ?? 0);
    errorMax = Math.max(errorMax, errorRatePct ?? 0);
    samples.set(entry.atMs, { atMs: entry.atMs, latencyP95Ms, errorRatePct });
  }
  const byTime = (a: { atMs: number }, b: { atMs: number }) => a.atMs - b.atMs;
  return {
    startMs,
    endMs,
    events: [...events.values()].sort(byTime),
    samples: [...samples.values()].sort(byTime),
    omitted,
    invalidReadings,
    latencyMax,
    errorMax,
  };
}
