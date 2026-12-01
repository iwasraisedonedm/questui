// A reference is installable only after its exact variant is implemented
// through a supported package API. This also drives the preview's props.
const buttonVariant = /^uiable-button-(icon|light|outline|solid)-(danger|dark|info|primary|secondary|success|warning)$/;

/** @param {string} id */
export function referenceButtonVariant(id) {
  const match = buttonVariant.exec(id);
  if (!match) return undefined;
  const [, treatment, referenceTone] = match;
  return /** @type {const} */ ({
    exportName: 'Button',
    registry: '/r/button.json',
    props: {
      treatment: /** @type {'icon' | 'light' | 'outline' | 'solid'} */ (treatment),
      tone: /** @type {'danger' | 'inverse' | 'info' | 'primary' | 'secondary' | 'success' | 'warning'} */ (
        referenceTone === 'dark' ? 'inverse' : referenceTone
      ),
    },
  });
}
