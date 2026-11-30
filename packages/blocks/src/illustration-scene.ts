export type DiagramLayout = 'line' | 'split' | 'merge' | 'relay' | 'hub' | 'grid' | 'directional' | 'fork';
export type OrbitLayout = 'single' | 'double' | 'triple' | 'twin' | 'diamond' | 'open' | 'dashed' | 'grid';
export type PulseLayout = 'rings' | 'coverage' | 'trace' | 'scan' | 'nodes' | 'wave' | 'spectrum';
export type IllustrationScene =
  | { kind: 'flow'; layout: DiagramLayout; labels: string[] }
  | { kind: 'orbit'; layout: OrbitLayout; labels: string[] }
  | { kind: 'pulse'; layout: PulseLayout; labels: string[] }
  | { kind: 'chat'; layout: 'thread' | 'split' | 'composer' | 'steps' | 'diff'; labels: string[] }
  | {
      kind: 'strip';
      layout: 'row' | 'column' | 'matrix' | 'rail' | 'ledger' | 'media' | 'pixels' | 'meter' | 'swatches';
      labels: string[];
    }
  | { kind: 'deck'; layout: 'file' | 'step' | 'bottom' | 'layer' | 'index'; labels: string[] }
  | { kind: 'type'; layout: 'cursor' | 'bracket' | 'inverse' | 'cells' | 'lines' | 'trace' | 'rail'; labels: string[] };

type Point = readonly [number, number];
type Node = { x: number; y: number; label: string; active: boolean };
type Track = { d: string; tone: 'rule' | 'guide' | 'signal'; dash?: boolean };
type Mark = { x: number; y: number; width: number; height: number; active: boolean };
type Art = { nodes: Node[]; tracks: Track[]; marks: Mark[] };

const center: Point = [160, 88];
const flowTerminals: Record<DiagramLayout, Point[]> = {
  line: [[56, 88], center, [264, 88]],
  split: [[56, 88], center, [264, 42], [264, 88], [264, 134]],
  merge: [[56, 42], [56, 88], [56, 134], center, [264, 88]],
  relay: [
    [54, 52],
    [160, 52],
    [266, 52],
    [266, 124],
    [160, 124],
    [54, 124],
  ],
  hub: [center, [56, 42], [160, 32], [264, 42], [56, 134], [160, 144], [264, 134]],
  grid: [
    [56, 44],
    [160, 44],
    [264, 44],
    [56, 132],
    [160, 132],
    [264, 132],
  ],
  fork: [
    [52, 88],
    [154, 54],
    [154, 122],
    [264, 88],
  ],
  directional: [
    [56, 62],
    [160, 62],
    [264, 62],
    [264, 126],
    [56, 126],
  ],
};
const flowLinks: Record<DiagramLayout, [number, number][]> = {
  line: [
    [0, 1],
    [1, 2],
  ],
  split: [
    [0, 1],
    [1, 2],
    [1, 3],
    [1, 4],
  ],
  merge: [
    [0, 3],
    [1, 3],
    [2, 3],
    [3, 4],
  ],
  relay: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
  ],
  hub: [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
    [0, 6],
  ],
  grid: [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 4],
    [2, 5],
    [3, 4],
    [4, 5],
  ],
  fork: [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
  ],
  directional: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 0],
  ],
};
const ring = (x: number, y: number, w: number, h: number, diamond = false) =>
  diamond
    ? `M${x - w} ${y}L${x} ${y - h} ${x + w} ${y} ${x} ${y + h}Z`
    : `M${x - w} ${y - h}H${x + w}V${y + h}H${x - w}Z`;

export function describeIllustration(scene: IllustrationScene): string {
  if (scene.kind !== 'flow') return scene.labels.filter(Boolean).join(', ');
  const connectors = flowLinks[scene.layout].flatMap(([from, to]) => {
    const a = scene.labels[from];
    const b = scene.labels[to];
    if (!a || !b) return [];
    return [scene.layout === 'hub' ? `${a} connects with ${b}` : `${a} leads to ${b}`];
  });
  return connectors.length ? connectors.join('; ') : scene.labels.filter(Boolean).join(', ');
}

export function illustrationArt(scene: Extract<IllustrationScene, { kind: 'flow' | 'orbit' | 'pulse' }>): Art {
  const nodes: Node[] = [];
  const tracks: Track[] = [];
  const marks: Mark[] = [];
  const node = ([x, y]: Point, index: number, active = false) => {
    const label = scene.labels[index];
    if (label) nodes.push({ x, y, label, active });
  };
  const track = (d: string, tone: Track['tone'] = 'rule', dash = false) => tracks.push({ d, tone, dash });
  if (scene.kind === 'flow') {
    const points = flowTerminals[scene.layout];
    const focus = scene.layout === 'hub' ? 0 : scene.layout === 'merge' || scene.layout === 'fork' ? 3 : 1;
    flowLinks[scene.layout].forEach(([i, j], index) => {
      const from = points[i];
      const to = points[j];
      if (!from || !to || !scene.labels[i] || !scene.labels[j]) return;
      const [x, y] = from;
      const [a, b] = to;
      const middle = (x + a) / 2;
      track(x === a ? `M${x} ${y}V${b}` : `M${x} ${y}H${middle}V${b}H${a}`, index === 0 ? 'signal' : 'rule');
      if (scene.layout !== 'hub' && x !== a) {
        const direction = Math.sign(a - x);
        const marker = a - direction * 47;
        track(`M${marker - direction * 4} ${b - 3}L${marker} ${b}L${marker - direction * 4} ${b + 3}`, 'signal');
      }
    });
    points.forEach((point, index) => {
      node(point, index, index === focus);
    });
  } else if (scene.kind === 'orbit') {
    const mode = scene.layout;
    const diamond = mode === 'diamond';
    const twin = mode === 'twin';
    if (twin) {
      track(ring(91, 88, 56, 50));
      track(ring(229, 88, 56, 50));
      track('M91 88H229', 'signal');
      ([center, [56, 38], [56, 138], [264, 38], [264, 138]] as const).forEach((point, i) => {
        node(point, i, i === 0);
      });
    } else {
      track(ring(160, 88, 112, 55, diamond), mode === 'dashed' ? 'signal' : 'rule', mode === 'dashed');
      if (['double', 'triple', 'diamond'].includes(mode)) track(ring(160, 88, 85, 41, diamond), 'guide');
      if (mode === 'triple') track(ring(160, 88, 59, 27), 'signal', true);
      if (mode === 'grid') {
        for (const x of [40, 80, 120, 160, 200, 240, 280]) track(`M${x} 18V158`, 'guide');
        for (const y of [28, 58, 88, 118, 148]) track(`M27 ${y}H293`, 'guide');
      }
      const ports: Point[] = [
        [160, 33],
        [272, 88],
        [160, 143],
        [48, 88],
        [58, 33],
        [262, 143],
      ];
      if (mode !== 'open') node(center, 0, true);
      ports.forEach((point, i) => {
        node(point, i + (mode === 'open' ? 0 : 1), mode === 'open' && i === 0);
      });
    }
  } else {
    const mode = scene.layout;
    if (mode === 'trace' || mode === 'wave' || mode === 'spectrum') {
      for (const y of [44, 66, 88, 110, 132]) track(`M20 ${y}H300`, 'guide');
      if (mode === 'trace') {
        track('M20 105H62l14-12 14 12h33l12 15 16-70 19 84 13-29h30l13-15 14 15h60', 'signal');
        node([248, 48], 0, true);
      } else {
        const heights =
          mode === 'wave'
            ? [8, 14, 22, 13, 36, 56, 28, 47, 63, 36, 51, 34, 18, 28, 16, 8]
            : [11, 17, 20, 31, 38, 48, 64, 68, 68, 64, 48, 38, 31, 20, 17, 11];
        for (const [i, height] of heights.entries()) {
          marks.push({ x: 27 + i * 17, y: 95 - height / 2, width: 7, height, active: i >= 5 && i <= 10 });
        }
        node([160, 151], 0, true);
      }
    } else {
      for (const [i, w] of [48, 72, 96, 120].entries())
        track(
          ring(160, 88, w, 16 + i * 15),
          i === 0 ? 'signal' : i === 3 ? 'guide' : 'rule',
          mode === 'scan' && i % 2 === 0,
        );
      if (mode === 'scan') track('M55 74H265M70 101H250', 'signal', true);
      if (mode === 'nodes') track('M40 88H280M160 26V150', 'signal');
      if (mode === 'coverage') {
        for (const x of [40, 80, 120, 160, 200, 240, 280]) {
          for (const y of [13, 163]) marks.push({ x, y, width: 2, height: 2, active: false });
        }
      }
      ([center, [52, 88], [268, 88], [160, 144], [160, 32]] as const).forEach((point, i) => {
        node(point, i, i === 0);
      });
    }
  }
  return { nodes, tracks, marks };
}
