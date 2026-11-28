import assert from 'node:assert/strict';
import { test } from 'node:test';
import { layoutTrace } from '../../packages/widgets/src/batch-02/trace-waterfall-model.ts';

const span = (id, startMs, durationMs, parentId) => ({ id, name: id, startMs, durationMs, parentId });

test('trace extent is the latest timed endpoint, not summed durations', () => {
  const { rows, endMs } = layoutTrace([
    span('late-child', 2, 3, 'root'),
    span('root', 0, 10),
    span('early-child', 1, 5.25, 'root'),
    span('instant', 10, 0),
    span('partial', 100, null),
  ]);
  assert.equal(endMs, 10);
  assert.deepEqual(
    rows.map(({ id, depth, timing }) => [id, depth, timing.kind]),
    [
      ['root', 0, 'interval'],
      ['early-child', 1, 'interval'],
      ['late-child', 1, 'interval'],
      ['instant', 0, 'interval'],
      ['partial', 0, 'unavailable'],
    ],
  );
  assert.equal(layoutTrace([span('only-zero', 0, 0)]).endMs, 0);
  assert.equal(layoutTrace(undefined).endMs, null);
});

test('bad input does not fabricate timings or duplicate cyclic and orphaned spans', () => {
  const { rows, omitted, invalidTiming, endMs } = layoutTrace([
    span('leaf', 0, 1, 'loop-a'),
    span('loop-a', 2, 1, 'loop-b'),
    span('loop-b', 1, 1, 'loop-a'),
    span('orphan', -1, 1, 'absent'),
    span('nonfinite', 0, NaN),
    span('overflow', Number.MAX_SAFE_INTEGER, 1),
    span('loop-a', 4, 12),
    null,
  ]);
  assert.equal(endMs, 3);
  assert.equal(omitted, 2);
  assert.equal(invalidTiming, 3);
  assert.equal(rows.length, 6);
  assert.equal(rows.filter(({ parentNote }) => parentNote?.startsWith('Parent cycle')).length, 1);
  assert.equal(rows.find(({ id }) => id === 'orphan')?.parentNote, 'Parent not recorded: absent');
  assert.deepEqual(
    rows
      .filter(({ timing }) => timing.kind === 'unavailable')
      .map(({ id }) => id)
      .sort(),
    ['nonfinite', 'orphan', 'overflow'],
  );
});
