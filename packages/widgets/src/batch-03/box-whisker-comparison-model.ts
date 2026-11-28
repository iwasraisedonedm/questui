export interface BoxWhiskerData {
  unit?: string;
  groups: readonly { label: string; samples: readonly (number | null)[] }[];
}

function interpolate(a: number, b: number, fraction: number): number {
  const span = b - a;
  return Number.isFinite(span) ? a + fraction * span : a * (1 - fraction) + b * fraction;
}

function quartile(sorted: readonly number[], fraction: number): number {
  // Hyndman–Fan type 7, using a zero-based rank.
  const rank = (sorted.length - 1) * fraction;
  const floor = Math.floor(rank);
  const lo = sorted[floor];
  const hi = sorted[Math.ceil(rank)];
  if (lo === undefined || hi === undefined) throw new RangeError('Quartiles require a nonempty sample.');
  return interpolate(lo, hi, rank - floor);
}

function outsideFence(value: number, edge: number, q1: number, q3: number): boolean {
  const gap = Math.abs(value - edge);
  const iqr = q3 - q1;
  if (gap === Infinity || iqr === Infinity) {
    // Halving first avoids overflow when subtracting opposite-sign finite values.
    return Math.abs(value / 2 - edge / 2) > 1.5 * (q3 / 2 - q1 / 2);
  }
  return gap > 1.5 * iqr;
}

function summarize(observations: readonly (number | null)[]) {
  const sorted: number[] = [];
  let missing = 0;
  let invalid = 0;
  for (const value of observations) {
    if (value === null) missing++;
    else if (Number.isFinite(value)) sorted.push(value === 0 ? 0 : value);
    else invalid++;
  }
  sorted.sort((a, b) => a - b);
  const [min] = sorted;
  const max = sorted.at(-1);
  if (min === undefined || max === undefined) return { count: 0, missing, invalid, stats: null };

  const q1 = quartile(sorted, 0.25);
  const median = quartile(sorted, 0.5);
  const q3 = quartile(sorted, 0.75);
  const outliers = new Map<number, number>();
  let lower: number | undefined;
  let upper: number | undefined;
  for (const value of sorted) {
    if ((value < q1 && outsideFence(value, q1, q1, q3)) || (value > q3 && outsideFence(value, q3, q1, q3))) {
      outliers.set(value, (outliers.get(value) ?? 0) + 1);
    } else {
      lower ??= value;
      upper = value;
    }
  }
  if (lower === undefined || upper === undefined) throw new RangeError('No observations inside the quartile fences.');
  return {
    count: sorted.length,
    missing,
    invalid,
    stats: { min, max, q1, median, q3, lower, upper, outliers },
  };
}

export function layoutBoxWhisker(data?: BoxWhiskerData) {
  const groups = (data?.groups ?? []).map(({ label, samples }) => ({ label, ...summarize(samples) }));
  let min = Infinity;
  let max = -Infinity;
  for (const { stats } of groups) {
    if (stats) {
      min = Math.min(min, stats.min);
      max = Math.max(max, stats.max);
    }
  }
  const span = max - min;
  const position = (value: number) => {
    if (span === 0) return 50;
    const ratio = Number.isFinite(span) ? (value - min) / span : (value / 2 - min / 2) / (max / 2 - min / 2);
    return 100 * Math.min(1, Math.max(0, ratio));
  };

  return {
    unit: data?.unit?.trim(),
    domain: min <= max ? { min, max } : null,
    groups: groups.map((group) => {
      const { stats } = group;
      return {
        ...group,
        plot: stats && {
          q1: position(stats.q1),
          q3: position(stats.q3),
          median: position(stats.median),
          lower: position(stats.lower),
          upper: position(stats.upper),
          outliers: Array.from(stats.outliers.keys(), position),
        },
      };
    }),
  };
}
