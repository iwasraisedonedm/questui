const hex = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

export function contrastRatio(first, second) {
  if (![first, second].every((value) => typeof value === 'string' && hex.test(value))) return null;
  const luminance = (value) => {
    const digits = value.slice(1);
    const rgb = (digits.length === 3 ? [...digits].map((x) => x + x).join('') : digits).match(/../g);
    return rgb
      .map((x) => parseInt(x, 16) / 255)
      .map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4))
      .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
  };
  const [a, b] = [luminance(first), luminance(second)].sort((left, right) => right - left);
  return (a + 0.05) / (b + 0.05);
}

const surfaces = ['bg', 'panel', 'raised'];
const text = ['fg', 'muted', 'accent', 'success', 'warning', 'danger'];
const checks = [
  ...surfaces.flatMap((surface) => [...text.map((ink) => [ink, surface, 4.5]), ['control-line', surface, 3]]),
  ['fg', 'accent-strong', 4.5],
  ['accent', 'accent-strong', 4.5],
];

export function assessPalette(palette) {
  return checks.map(([ink, surface, minimum]) => {
    const ratio = contrastRatio(palette?.[ink], palette?.[surface]);
    return { ink, surface, minimum, ratio, pass: ratio !== null && ratio >= minimum };
  });
}

export function normalizePalette(candidate, roles) {
  if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return null;
  if (
    Object.keys(candidate).length !== roles.length ||
    roles.some(
      (role) =>
        !Object.hasOwn(candidate, role) || typeof candidate[role] !== 'string' || !hex.test(candidate[role].trim()),
    )
  )
    return null;
  return Object.fromEntries(roles.map((role) => [role, candidate[role].trim().toLowerCase()]));
}
