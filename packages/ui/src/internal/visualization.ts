export type Datum = { label: string; value: number };
export const palette = [
  'var(--tui-accent)',
  'var(--tui-success)',
  'var(--tui-warning)',
  'var(--tui-danger)',
  'var(--tui-muted)',
];
export const finiteRows = <T extends Datum>(rows: T[]) => rows.filter((r) => Number.isFinite(r.value));
export function extent(values: number[], includeZero = false) {
  let lo = includeZero ? 0 : Infinity,
    hi = includeZero ? 0 : -Infinity;
  for (const value of values) {
    if (Number.isFinite(value)) {
      lo = Math.min(lo, value);
      hi = Math.max(hi, value);
    }
  }
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) return { lo: 0, hi: 1 };
  return { lo, hi };
}
export function unit(value: number, lo: number, hi: number) {
  if (lo === hi) return 0.5;
  const scale = Math.max(Math.abs(lo), Math.abs(hi), 1);
  return Math.max(0, Math.min(1, (value / scale - lo / scale) / (hi / scale - lo / scale)));
}
export function fractions(values: number[]) {
  let max = 0;
  for (const v of values) max = Math.max(max, v);
  if (max <= 0) return values.map(() => 0);
  const sum = values.reduce((s, v) => s + v / max, 0);
  return values.map((v) => v / max / sum);
}
export function polar(cx: number, cy: number, r: number, a: number) {
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}
