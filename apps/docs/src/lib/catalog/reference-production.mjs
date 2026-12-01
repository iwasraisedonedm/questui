import { referenceButtonVariant } from './reference-button-variants.mjs';

const tones = 'danger|dark|info|primary|secondary|success|warning';
const badge = new RegExp('^uiable-badge-(light|outline|pill|solid)-(' + tones + ')$');
const alert = new RegExp('^uiable-alert-(border-left|icon|light|outlined|solid)-(' + tones + ')$');
const progress = new RegExp('^uiable-progress-solid-(' + tones + ')$');

/** @param {string} tone */
function signal(tone) {
  return /** @type {'danger'|'inverse'|'info'|'primary'|'secondary'|'success'|'warning'} */ (
    tone === 'dark' ? 'inverse' : tone
  );
}

/** @param {string} id */
export function referenceBadgeVariant(id) {
  const match = badge.exec(id);
  if (!match) return undefined;
  const [, shape, tone] = match;
  return {
    treatment: /** @type {'light'|'outline'|'marked'|'solid'} */ (shape === 'pill' ? 'marked' : shape),
    signalTone: signal(tone),
  };
}

/** @param {string} id */
export function referenceAlertVariant(id) {
  const match = alert.exec(id);
  if (!match) return undefined;
  const [, shape, tone] = match;
  const treatment = /** @type {'rail'|'light'|'outline'|'solid'} */ (
    shape === 'border-left' ? 'rail' : shape === 'icon' ? 'light' : shape === 'outlined' ? 'outline' : shape
  );
  return { props: { treatment, signalTone: signal(tone), announcement: /** @type {const} */ ('off') }, icon: shape === 'icon' };
}

/** @param {string} id */
export function referenceProgressVariant(id) {
  const match = progress.exec(id);
  return match ? { tone: signal(match[1]) } : undefined;
}

/** @param {string} id */
export function referenceHeadingVariant(id) {
  const match = /^uiable-typography-h([1-6])$/.exec(id);
  if (!match) return undefined;
  return { scale: /** @type {const} */ ('compact'), visualLevel: /** @type {1|2|3|4|5|6} */ (Number(match[1])) };
}

/** @param {string} id */
export function referenceSpinnerVariant(id) {
  const match = /^uiable-spinner-(bars-scale|wave-helix|dots-pulse|segmented-aperture|capsule-track|growing|border)$/.exec(id);
  if (!match) return undefined;
  return {
    mode: /** @type {'bars-scale'|'wave-helix'|'dots-pulse'|'segmented-aperture'|'capsule-track'|'growing'|'border'} */ (match[1]),
    showLabel: true,
  };
}

/** @param {string} id */
export function referenceProduction(id) {
  const button = referenceButtonVariant(id);
  if (button) return button;
  const badge = referenceBadgeVariant(id);
  if (badge) return { exportName: 'Badge', registry: '/r/badge.json', props: badge };
  const alert = referenceAlertVariant(id);
  if (alert) return { exportName: 'Alert', registry: '/r/alert.json', props: alert.props, ...(alert.icon ? { slots: ['icon'] } : {}) };
  const progress = referenceProgressVariant(id);
  if (progress) return { exportName: 'Progress', registry: '/r/progress.json', props: progress };
  const heading = referenceHeadingVariant(id);
  if (heading) return { exportName: 'Heading', registry: '/r/heading.json', props: heading };
  const spinner = referenceSpinnerVariant(id);
  if (spinner) return { exportName: 'Spinner', registry: '/r/spinner.json', props: spinner };
  return undefined;
}
