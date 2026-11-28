import assert from 'node:assert/strict';
import test from 'node:test';
import { layoutBoxWhisker } from '../../packages/widgets/src/batch-03/box-whisker-comparison-model.ts';

test('uses type-7 quartiles and observed whiskers, includes both fences, preserves repeated outliers', () => {
  const samples = Object.freeze([100, -100, -100, -2, -1, 1, 1, 2, 4, 4, 4, 5, 10, null, 100]);
  const result = layoutBoxWhisker({
    unit: 'ms',
    groups: [
      { label: 'bounds', samples: [-100, 0, 0, 0, 1, 1, 2, 2, 2, 5, 100, 100] },
      { label: 'repeated', samples },
      { label: 'zeroes', samples: [0, 0, null, NaN, Infinity, -Infinity] },
    ],
  });
  const [bounds, repeated, zeroes] = result.groups;
  assert.deepEqual(result.domain, { min: -100, max: 100 });
  assert.deepEqual(bounds.stats, {
    min: -100,
    max: 100,
    q1: 0,
    median: 1.5,
    q3: 2.75,
    lower: 0,
    upper: 5,
    outliers: new Map([
      [-100, 1],
      [100, 2],
    ]),
  });
  assert.equal(repeated.stats.outliers.get(-100), 2);
  assert.equal(repeated.stats.outliers.get(100), 2);
  assert.deepEqual([zeroes.count, zeroes.missing, zeroes.invalid], [2, 1, 3]);
  assert.equal(zeroes.plot.median, 50);
  const boundary = layoutBoxWhisker({ groups: [{ label: 'inclusive', samples: [-3, 0, 0, 0, 1, 2, 2, 2, 5] }] });
  assert.equal(boundary.groups[0].stats.lower, -3);
  assert.equal(boundary.groups[0].stats.upper, 5);
});

test('lays out empty, singleton, negative and opposite-sign extreme observations without invalid positions', () => {
  assert.equal(layoutBoxWhisker().domain, null);
  const single = layoutBoxWhisker({
    groups: [
      { label: 'empty', samples: [null, NaN] },
      { label: 'one', samples: [-42] },
    ],
  });
  assert.equal(single.groups[0].stats, null);
  assert.equal(single.groups[0].missing, 1);
  assert.deepEqual(single.domain, { min: -42, max: -42 });
  assert.deepEqual(single.groups[1].plot, { q1: 50, median: 50, q3: 50, lower: 50, upper: 50, outliers: [] });
  const big = Number.MAX_VALUE;
  const extreme = layoutBoxWhisker({
    groups: [
      { label: 'wide', samples: [-big, big] },
      { label: 'tight with extreme outlier', samples: [-big, -big, -big, -big, big] },
    ],
  });
  assert.ok(Math.abs(extreme.groups[0].plot.q1 - 25) < 1e-10);
  assert.deepEqual(
    { ...extreme.groups[0].plot, q1: 25 },
    { q1: 25, q3: 75, median: 50, lower: 0, upper: 100, outliers: [] },
  );
  assert.deepEqual(extreme.groups[1].plot.outliers, [100]);
});
