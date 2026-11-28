export const clampInt = (v: number, min: number, max: number, fallback: number) =>
  Number.isFinite(v) ? Math.max(min, Math.min(max, Math.trunc(v))) : fallback;
export function luminanceChar(value: number, ramp: string) {
  const chars = Array.from(ramp || ' .:-=+*#%@');
  const v = Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
  return chars[Math.round(v * (chars.length - 1))];
}
export function raster(rows: number[][], ramp = ' .:-=+*#%@') {
  return rows
    .slice(0, 80)
    .map((row) =>
      row
        .slice(0, 160)
        .map((v) => luminanceChar(v, ramp))
        .join(''),
    )
    .join('\n');
}
export function grid(w: number, h: number, fn: (x: number, y: number) => string) {
  return Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => fn(x, y)).join('')).join('\n');
}
export function braille(rows: number[][]) {
  const h = Math.min(128, rows.length),
    w = Math.min(
      256,
      rows.reduce((m, r) => Math.max(m, r.length), 0),
    );
  const bits = [
    [1, 8],
    [2, 16],
    [4, 32],
    [64, 128],
  ];
  const out = [];
  for (let y = 0; y < h; y += 4) {
    let line = '';
    for (let x = 0; x < w; x += 2) {
      let mask = 0;
      for (let dy = 0; dy < 4; dy++)
        for (let dx = 0; dx < 2; dx++) if ((rows[y + dy]?.[x + dx] ?? 0) > 0) mask |= bits[dy]?.[dx] ?? 0;
      line += String.fromCharCode(0x2800 + mask);
    }
    out.push(line);
  }
  return out.join('\n');
}
