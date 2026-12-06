// Small original 3×5 letter/digit alphabet for the ASCII-title recipes.
const alphabet = {
  A: '252777555',
  B: '655656556',
  C: '344444443',
  D: '655555556',
  E: '744644447',
  F: '744644444',
  G: '344455553',
  H: '555755555',
  I: '722222227',
  J: '111115552',
  K: '556644655',
  L: '444444447',
  M: '577555555',
  N: '577775555',
  O: '255555552',
  P: '655644444',
  Q: '255555572',
  R: '655656555',
  S: '344211116',
  T: '722222222',
  U: '555555552',
  V: '555555522',
  W: '555555775',
  X: '555252555',
  Y: '555222222',
  Z: '711244447',
  0: '75557',
  1: '22227',
  2: '71747',
  3: '71717',
  4: '55711',
  5: '74717',
  6: '74757',
  7: '71111',
  8: '75757',
  9: '75717',
  '?': '61202',
  ' ': '00000',
  '-': '00700',
};
export function renderTuileGlyphs(text) {
  const keys = [...text.toUpperCase()].slice(0, 32);
  return Array.from({ length: 5 }, (_, row) =>
    keys
      .map((key) => {
        const glyph = alphabet[key] ?? alphabet['?'];
        const cell = Number(glyph[glyph.length > 5 ? [0, 1, 3, 5, 8][row] : row]);
        return [4, 2, 1].map((bit) => (cell & bit ? '#' : ' ')).join('');
      })
      .join(' '),
  ).join('\n');
}

export function makeTuileJsonTree(value) {
  if (value === undefined) return [];
  const visited = new WeakSet();
  let budget = 120;
  const walk = (label, item, depth) => {
    if (item && typeof item === 'object') {
      if (visited.has(item)) return { name: label + ': [already shown]' };
      if (depth >= 7 || budget <= 0) return { name: label + ': [more data]' };
      visited.add(item);
      const children = [];
      for (const key of Object.keys(item).slice(0, 30)) {
        if (--budget <= 0) {
          children.push({ name: '[more items]' });
          break;
        }
        const descriptor = Object.getOwnPropertyDescriptor(item, key);
        children.push(
          descriptor && 'value' in descriptor ? walk(key, descriptor.value, depth + 1) : { name: key + ': [accessor]' },
        );
      }
      return { name: label, open: depth === 0, children };
    }
    const display = typeof item === 'string' ? JSON.stringify(item.slice(0, 160)) : String(item);
    return { name: label + ': ' + display };
  };
  return [walk('root', value, 0)];
}

/**
 * A short, rendered-as-text subset. HTML and URL markup are not interpreted.
 * @param {string} source
 * @returns {({kind:'code',text:string,language:string}|{kind:'list',items:string[]}|{kind:'heading'|'text',text:string})[]}
 */
export function markdownBlocks(source) {
  const lines = source.slice(0, 24000).split(/\r?\n/).slice(0, 500);
  const result = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    if (line.startsWith('```')) {
      const language =
        line
          .slice(3)
          .trim()
          .match(/^[\w-]{1,20}$/)?.[0] ?? 'text';
      const code = [];
      while (i + 1 < lines.length && lines[i + 1].trim() !== '```') code.push(lines[++i]);
      if (lines[i + 1]?.trim() === '```') i++;
      result.push({ kind: 'code', text: code.join('\n'), language });
    } else if (/^#{1,6}\s/.test(line)) result.push({ kind: 'heading', text: line.replace(/^#{1,6}\s+/, '') });
    else if (/^[-*]\s/.test(line)) {
      const items = [line.slice(2).trim()];
      while (/^\s*[-*]\s/.test(lines[i + 1] ?? '')) items.push(lines[++i].trim().slice(2).trim());
      result.push({ kind: 'list', items });
    } else result.push({ kind: 'text', text: line });
  }
  return result;
}

/** @param {string} text @returns {{kind:'strong'|'em'|'code'|'text',text:string}[]} */
export function markdownSpans(text) {
  return text
    .split(/(\*\*[^*\n]+\*\*|\*[^*\n]+\*|`[^`\n]+`)/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith('**') && part.endsWith('**')
        ? { kind: 'strong', text: part.slice(2, -2) }
        : part.startsWith('*') && part.endsWith('*')
          ? { kind: 'em', text: part.slice(1, -1) }
          : part.startsWith('`') && part.endsWith('`')
            ? { kind: 'code', text: part.slice(1, -1) }
            : { kind: 'text', text: part },
    );
}
