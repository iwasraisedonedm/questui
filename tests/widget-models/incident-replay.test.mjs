import assert from 'node:assert/strict';
import { test } from 'node:test';
import { normalizeIncidentReplay } from '../../packages/widgets/src/batch-01/incident-replay-model.ts';

test('incident replay keeps the caller window and preserves zero, unknown, and partial samples', () => {
  const result = normalizeIncidentReplay({
    window: { startMs: 1000, endMs: 2000 },
    events: [
      { id: 'alert', atMs: 1700, label: 'Latency alert', kind: 'alert' },
      { id: 'deploy', atMs: 1100, label: 'Gateway deploy', kind: 'deploy' },
      { id: 'outside', atMs: 999, label: 'Earlier event', kind: 'alert' },
      { id: 'deploy', atMs: 1200, label: 'Duplicated ID', kind: 'deploy' },
    ],
    samples: [
      { atMs: 2000, latencyP95Ms: 15.8, errorRatePct: -1 },
      { atMs: 1000, latencyP95Ms: 0, errorRatePct: 0 },
      { atMs: 1000, latencyP95Ms: 550, errorRatePct: 5 },
      { atMs: 1500, latencyP95Ms: null, errorRatePct: 5.2 },
    ],
  });
  assert.deepEqual(
    result.events.map(({ id }) => id),
    ['deploy', 'alert'],
  );
  assert.deepEqual(result.samples, [
    { atMs: 1000, latencyP95Ms: 0, errorRatePct: 0 },
    { atMs: 1500, latencyP95Ms: null, errorRatePct: 5.2 },
    { atMs: 2000, latencyP95Ms: 15.8, errorRatePct: null },
  ]);
  assert.equal(result.omitted, 3);
  assert.equal(result.invalidReadings, 1);
  assert.equal(result.latencyMax, 15.8);
  assert.equal(result.errorMax, 5.2);
});

test('incident replay rejects invalid windows without synthesizing time', () => {
  for (const window of [
    { startMs: 1, endMs: 1 },
    { startMs: 2, endMs: 1 },
    { startMs: 0, endMs: Infinity },
    { startMs: 0, endMs: 9e15 },
  ])
    assert.equal(normalizeIncidentReplay({ window }), null);
});
