export type PhoneRule = { groups: number[]; trunk?: string; leading?: string };
export type PhoneFormat = 'national' | 'international';
type RuleSet = Record<string, PhoneRule>;

export function phoneFormats(value: string, selected: string, rules: RuleSet) {
  const text = value.trim();
  if (!/^\+?[\d\s().-]+$/.test(text)) return undefined;
  const digits = text.replace(/\D/g, '');
  const explicit = text.startsWith('+');
  const code = explicit
    ? Object.keys(rules).filter(key => /^\+[1-9]\d{0,2}$/.test(key)&&digits.startsWith(key.slice(1)))
      .sort((a,b) => b.length-a.length)[0]
    : selected;
  if (!code || !Object.hasOwn(rules, code) || !/^\+[1-9]\d{0,2}$/.test(code)) return undefined;
  const { groups, trunk = '', leading } = rules[code];
  if (!groups.length || groups.some(n => !Number.isInteger(n) || n < 1 || n > 15)) return undefined;
  const length = groups.reduce((n, group) => n+group, 0);
  if (length+code.length-1 > 15) return undefined;
  let national = explicit ? digits.slice(code.length-1) : digits;
  if (!explicit && trunk && national.length === length+trunk.length && national.startsWith(trunk))
    national = national.slice(trunk.length);
  if (national.length !== length || (leading && !leading.includes(national[0]))) return undefined;
  let start=0;
  const local=groups.map(group => {
    const part=national.slice(start,start+group);
    start+=group;
    return part;
  }).join(' ');
  return { code, national:trunk+local, international:code+' '+local };
}
