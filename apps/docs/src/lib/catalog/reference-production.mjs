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
export function referencePairedBadge(id) {
  if (id !== 'uiable-badge-gradient') return undefined;
  return {
    exportName: 'Badge',
    variant: 'paired-signals',
    props: { treatment: /** @type {const} */ ('paired') },
    pairs: /** @type {const} */ ([
      ['primary', 'warning'],
      ['info', 'primary'],
      ['warning', 'danger'],
      ['success', 'info'],
      ['secondary', 'primary'],
    ]),
    contentNote:
      'Render text labels with two adjacent solid semantic cells via signalTone and pairedTone. This replaces continuous gradients and glass with square tokenized accents. Cells are decorative, and the visible label remains the source of meaning.',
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
  return {
    props: { treatment, signalTone: signal(tone), announcement: /** @type {const} */ ('off') },
    icon: shape === 'icon',
  };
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
  const match =
    /^uiable-spinner-(bars-scale|wave-helix|dots-pulse|segmented-aperture|capsule-track|growing|border)$/.exec(id);
  if (!match) return undefined;
  return {
    mode: /** @type {'bars-scale'|'wave-helix'|'dots-pulse'|'segmented-aperture'|'capsule-track'|'growing'|'border'} */ (
      match[1]
    ),
    showLabel: true,
  };
}

const nativeButtons = /** @type {const} */ ({
  'button-default': 'primary',
  'button-secondary': 'secondary',
  'button-outline': 'outline',
  'button-quiet': 'quiet',
  'button-danger': 'danger',
  'button-icon-only': 'outline',
  'uiable-button-default': 'primary',
  'uiable-button-secondary': 'secondary',
  'uiable-button-outline': 'outline',
  'uiable-button-ghost': 'quiet',
  'uiable-button-destructive': 'danger',
  'uiable-button-icon': 'outline',
  'uiable-button-render': 'primary',
});

const nativeAlerts = /** @type {const} */ ({
  'alert-default': 'info',
  'alert-info': 'info',
  'alert-success': 'success',
  'alert-warning': 'warning',
  'alert-danger': 'danger',
});

/** @param {string} id */
export function referenceNativeButton(id) {
  if (!Object.hasOwn(nativeButtons, id)) return undefined;
  const variant = nativeButtons[/** @type {keyof typeof nativeButtons} */ (id)];
  const icon = id === 'button-icon-only' || id === 'uiable-button-icon';
  return {
    exportName: 'Button',
    props: { variant },
    ...(icon ? { contentNote: 'Provide a decorative icon and a descriptive aria-label.' } : {}),
  };
}

const buttonEssentials = /** @type {const} */ ({
  'button-sizes': [
    'basic-sizes',
    {},
    ['sm', 'md', 'lg'],
    'Choose the small, default medium, or large Button based on the product action and space. Use an actual destination or native action.',
  ],
  'button-inline-link': [
    'action-link',
    { variant: 'link' },
    [],
    'Pass href for actual navigation. A Button without href retains native button semantics for actions.',
  ],
  'button-pending': [
    'one-pending',
    { pending: true },
    [],
    'When a real host action is in progress, use pending and visible progress text with a decorative Spinner. While pending, the button is disabled and cannot resubmit.',
  ],
  'uiable-button-link': [
    'link-button',
    { variant: 'link' },
    [],
    'Use link appearance without href for a real action; add href only when navigating. Use meaningful link text or a named form intent.',
  ],
  'uiable-button-spinner': [
    'positioned-pending',
    { pending: true },
    [],
    'Use Button pending with visible progress text and a decorative small Spinner before or after it. Keep the primary and secondary styling distinct; the host sets and clears pending from actual work.',
  ],
  'uiable-button-size': [
    'paired-sizes',
    {},
    ['xs', 'sm', 'md', 'lg'],
    'Pair text and icon-only actions at each size with iconOnly. Supply a real destination or action, an accessible name for the icon-only control, and an aria-hidden decorative glyph.',
  ],
  'uiable-button-with-icon': [
    'positioned-icons',
    {},
    [],
    'Place a decorative aria-hidden glyph before or after visible action text; use the actual action or destination. No icon package is required.',
  ],
  'uiable-button-with-badge': [
    'unread-indicator',
    { variant: 'outline', iconOnly: true, attention: true },
    [],
    'Use actual unread state to show or clear attention. Give the icon-only Button a label including the count or unread state and send the user to a real notification inbox. The square is a nonanimated decorative indicator.',
  ],
});
/** @param {string} id */
export function referenceButtonEssential(id) {
  const motion = /** @type {const} */ ({
    'uiable-button-animated': 'wipe',
    'uiable-button-animated-border': 'trace',
    'uiable-button-animated-gradient': 'stepped-wipe',
  });
  if (Object.hasOwn(motion, id)) {
    const treatment = motion[/** @type {keyof typeof motion} */ (id)];
    return {
      exportName: /** @type {const} */ ('Button'),
      variant: 'motion-' + treatment,
      props: { variant: /** @type {const} */ ('outline'), motion: treatment },
      contentNote:
        'Supply the real href, native action or form intent. Motion is decorative hover and focus feedback, not a status. ' +
        (treatment === 'stepped-wipe'
          ? 'The original gradient is a hard-stop accent sweep across flat semantic raised and panel surfaces to preserve quesTUI’s design contract.'
          : treatment === 'trace'
            ? 'A square perimeter highlight traces once, with a static border when motion is reduced.'
            : 'A flat square surface wipes in with a static interaction state under reduced motion.'),
    };
  }
  if (id === 'uiable-button-ai' || id === 'uiable-button-contextual-feedback') {
    const thinking = id === 'uiable-button-ai';
    return {
      exportName: /** @type {const} */ ('Button'),
      variant: thinking ? 'async-thinking' : 'async-status',
      props: {
        variant: /** @type {const} */ ('outline'),
        feedback: thinking ? /** @type {const} */ ('thinking') : /** @type {const} */ ('status'),
      },
      contentNote:
        'Use a native submit Button and an existing status region. Set aria-busy while awaiting your actual action; guard both duplicate clicks and form submissions while retaining focus. Apply outcome or data-button-outcome only when the host confirms success or failure. ' +
        (thinking
          ? 'Use a concise thinking label; the optional rail draws once. The documentation generates a local catalog readout and sends no AI request.'
          : 'Use Sync / Syncing / Synced and failure text and marks, not color or a simulated timer.'),
    };
  }
  if (id === 'uiable-button-toggle')
    return {
      exportName: /** @type {const} */ ('Button'),
      variant: 'theme-icon-toggle',
      props: {
        variant: /** @type {const} */ ('outline'),
        size: /** @type {const} */ ('sm'),
        iconOnly: true,
        pressedStyle: /** @type {const} */ ('accent'),
      },
      contentNote:
        'Use a stable accessible name, aria-controls bound to the real caller-owned scene, and aria-pressed reflecting the active scene theme. Swap decorative sun and moon glyphs alongside the actual data-tui-theme value. Hide the enhancement until wired; the scene remains readable without scripting. Persistence is optional host behavior.',
    };
  if (id === 'uiable-button-social')
    return {
      exportName: /** @type {const} */ ('Button'),
      variant: 'social-links',
      props: { variant: /** @type {const} */ ('quiet'), iconOnly: true, size: /** @type {const} */ ('sm') },
      parts: [{ exportName: 'Separator', props: { vertical: true } }],
      contentNote:
        'Render a labeled navigation group with a real search destination, actual social/community or repository links, and decorative named icons. Insert vertical aria-hidden Separators between items. Use a contrasting Button variant for the priority destination. Links that have no configured destination are omitted.',
    };
  if (id === 'uiable-button-copy')
    return {
      exportName: 'Clipboard',
      variant: 'icon-copy',
      props: { layout: 'icon' },
      contentNote:
        'Supply the actual copyable value and a specific buttonLabel. Success is indicated only after a browser write resolves; the value remains selectable when clipboard permission or scripting is unavailable.',
    };
  if (!Object.hasOwn(buttonEssentials, id)) return undefined;
  const [variant, props, sizes, contentNote] = buttonEssentials[/** @type {keyof typeof buttonEssentials} */ (id)];
  return {
    exportName: 'Button',
    variant,
    props,
    contentNote,
    ...(sizes.length ? { sizes } : {}),
    ...(variant === 'one-pending' || variant === 'positioned-pending'
      ? { parts: [{ exportName: 'Spinner', props: { size: 'sm', 'aria-hidden': true } }] }
      : {}),
  };
}

/** @param {string} id */
export function referenceNativeAlert(id) {
  if (!Object.hasOwn(nativeAlerts, id)) return undefined;
  const tone = nativeAlerts[/** @type {keyof typeof nativeAlerts} */ (id)];
  return {
    exportName: 'Alert',
    props: { tone, announcement: /** @type {const} */ ('off') },
  };
}

/** @param {string} id */
export function referenceSwitchTreatment(id) {
  const themed = /** @type {const} */ ({
    'uiable-switch-animated-theme': {
      props: { themeStyle: 'celestial' },
      variant: 'animated-theme',
      contentNote:
        'Set themeTarget to the real caller-owned element ID. Its data-tui-theme changes between dayTheme and nightTheme. Use themeStyle="stretch" for the companion stretch treatment. Motion is optional and no setting is stored by the component.',
    },
    'uiable-switch-toggle-theme': {
      props: { themeStyle: 'icons' },
      variant: 'toggle-theme',
      contentNote:
        'Set themeTarget to the real caller-owned element ID. The switch and labeled Light mode / Dark mode shortcuts stay in sync with that target. For a global preference explicitly target the document root and manage persistence in the host.',
    },
  });
  if (Object.hasOwn(themed, id))
    return {
      exportName: /** @type {const} */ ('Switch'),
      ...themed[/** @type {keyof typeof themed} */ (id)],
    };
  const cases = /** @type {const} */ ({
    'uiable-switch-animated-stretch': { props: { motion: 'stretch' }, variant: 'stretch' },
    'uiable-switch-color-options': { props: {}, tones: ['success', 'info', 'warning', 'danger'], variant: 'tones' },
    'uiable-switch-outline': { props: { appearance: 'outline' }, variant: 'outline' },
    'uiable-switch-sizes': { props: {}, sizes: ['sm', 'md', 'lg'], variant: 'sizes' },
    'uiable-switch-square': { props: { appearance: 'square' }, variant: 'square' },
  });
  if (!Object.hasOwn(cases, id)) return undefined;
  const recipe = cases[/** @type {keyof typeof cases} */ (id)];
  return {
    exportName: /** @type {const} */ ('Switch'),
    ...recipe,
    contentNote:
      'Give every setting a stable label, a native name and value, and an actual checked state. Unchecked settings are omitted from form data.' +
      (recipe.variant === 'tones'
        ? ' Pass one tone per state as a visual cue, not the only indication.'
        : recipe.variant === 'sizes'
          ? ' Pass controlSize per switch to use the appropriate control density.'
          : recipe.variant === 'stretch'
            ? ' Stretch motion is disabled when reduced motion or forced colors is requested.'
            : ''),
  };
}

const choiceCases = /** @type {const} */ ({
  'nine-checkbox-demo': {
    exportName: 'Checkbox',
    props: {},
    contentNote: 'Provide the accessible name with aria-label.',
  },
  'nine-checkbox-with-label-demo': { exportName: 'Checkbox', props: {}, contentNote: 'Supply the visible label.' },
  'nine-checkbox-disabled-demo': {
    exportName: 'Checkbox',
    props: { disabled: true },
    contentNote: 'Provide the accessible name with aria-label.',
  },
  'nine-checkbox-error-demo': {
    exportName: 'Checkbox',
    props: { 'aria-invalid': true },
    contentNote: 'Supply id, aria-label and the actual error as hint.',
  },
  'uiable-checkbox-basic': { exportName: 'Checkbox', props: {}, contentNote: 'Supply the visible label.' },
  'uiable-checkbox-description': {
    exportName: 'Checkbox',
    props: {},
    contentNote: 'Supply id, label and hint to link the explanation.',
  },
  'uiable-checkbox-disabled': {
    exportName: 'Checkbox',
    props: { disabled: true },
    contentNote: 'Supply the visible label.',
  },
  'uiable-checkbox-invalid': {
    exportName: 'Checkbox',
    props: { 'aria-invalid': true },
    contentNote: 'Supply id, label and the actual error as hint.',
  },
  'uiable-switch-choice-card': {
    exportName: 'Switch',
    props: {},
    contentNote:
      'Put two or more individually labeled Switch controls with actual names and values in a fieldset with tui-flow tui-frame tui-cell-inset and a legend with tui-label.',
  },
  'uiable-switch-description': {
    exportName: 'Switch',
    props: {},
    contentNote:
      'Put the named Switch under a fieldset legend. Associate persistent explanation via aria-describedby on the Switch.',
  },
  'uiable-switch-disabled': {
    exportName: 'Switch',
    props: { disabled: true },
    contentNote: 'Supply the visible label for the unavailable setting. Native disabled controls are not submitted.',
  },
  'uiable-switch-invalid': {
    exportName: 'Switch',
    props: { 'aria-invalid': true },
    contentNote:
      'Supply the actual validation message and associate it via aria-describedby. Clear the invalid state once corrected.',
  },
  'nine-switch-demo': {
    exportName: 'Switch',
    props: { hideLabel: true },
    contentNote: 'Supply a descriptive label; it remains accessible.',
  },
  'nine-switch-with-label-demo': { exportName: 'Switch', props: {}, contentNote: 'Supply the visible label.' },
  'nine-switch-disabled-demo': {
    exportName: 'Switch',
    props: { hideLabel: true, disabled: true },
    contentNote: 'Supply a descriptive label; it remains accessible.',
  },
});

/** @param {string} id */
export function referenceChoiceVariant(id) {
  if (!Object.hasOwn(choiceCases, id)) return undefined;
  const item = choiceCases[/** @type {keyof typeof choiceCases} */ (id)];
  return { ...item };
}

/** @param {string} id */
export function referenceToggleGroup(id) {
  const cases = /** @type {const} */ ({
    'uiable-toggle-group-animated-toolbar': {
      variant: 'animated-tools',
      props: { multiple: false, appearance: 'filled-icon', slideIndicator: true, required: true },
    },
    'uiable-toggle-group-font-weight-selector': {
      variant: 'weight-samples',
      props: { multiple: false, appearance: 'type-sample', spacing: 'separated', required: true },
    },
    'uiable-toggle-group-disabled': { variant: 'disabled', props: { multiple: true } },
    'uiable-toggle-group-filled-icon': { variant: 'icons', props: { multiple: true, appearance: 'filled-icon' } },
    'uiable-toggle-group-outline': { variant: 'outline', props: { multiple: false, appearance: 'outline' } },
    'uiable-toggle-group-sizes': {
      variant: 'sizes',
      props: { multiple: true, spacing: 'separated' },
      sizes: ['sm', 'md', 'lg'],
    },
    'uiable-toggle-group-spacing': { variant: 'spacing', props: { multiple: true, spacing: 'separated' } },
    'uiable-toggle-group-vertical': { variant: 'vertical', props: { multiple: true, orientation: 'vertical' } },
  });
  if (!Object.hasOwn(cases, id)) return undefined;
  const recipe = cases[/** @type {keyof typeof cases} */ (id)];
  return {
    exportName: /** @type {const} */ ('SegmentedControl'),
    ...recipe,
    contentNote:
      'Pass a legend, native name and actual option labels and stable values. Use native radio behavior for a single choice or repeated checkbox values for multiple choices.' +
      (recipe.variant === 'animated-tools'
        ? ' Supply real tool keys, labels and glyphs with the active tool as value. Handle native change on the host to choose a tool or submit through the host form. The sliding underline is optional decoration with a static selected state.'
        : recipe.variant === 'weight-samples'
          ? ' Give each font-weight option its displayed label, real stable value, and sampleWeight (300, 400, 500, or 700). Use the caller’s stored weight as value and submit to the real settings form.'
          : recipe.variant === 'disabled'
            ? ' Mark unavailable options disabled; those values are not submitted.'
            : recipe.variant === 'icons'
              ? ' Put a decorative glyph on each option and preserve its real accessible label.'
              : recipe.variant === 'sizes'
                ? ' Use option.controlSize for actual size differences.'
                : ''),
  };
}

/** @param {string} id */
export function referenceInteractiveSlider(id) {
  if (['nine-slider-range-demo', 'uiable-slider-range', 'uiable-slider-price-range'].includes(id))
    return {
      exportName: 'Range',
      variant: id.includes('price') ? 'price-distribution' : 'band',
      props: { mode: /** @type {const} */ ('band') },
      contentNote:
        'Give the endpoints distinct names and labels, plus ordered initial values and shared bounds. Both endpoints submit natively; check ordering on the server when JavaScript is off.' +
        (id.includes('price')
          ? ' Supply real distribution buckets in ascending order at equal-width intervals across the bounds. Pass optional preset labels and pairs from your own filter.'
          : ''),
    };
  if (id === 'uiable-slider-controlled')
    return {
      exportName: 'Slider',
      variant: 'numeric-companion',
      props: {},
      contentNote:
        'Supply the actual unit, label, native name, bounds, step and value. Set numberLabel to enable an optional exact-value input. The named Slider is the only submitted field; it works without JS.',
    };
  if (id === 'uiable-slider-emoji-rating')
    return {
      exportName: 'Slider',
      variant: 'rating',
      props: { min: 1, max: 5, step: 1 },
      contentNote:
        'Supply caller-owned valueLabels with value, label and optional decorative glyph. Keep labels distinct and real. The enhanced control exposes meaningful value text; an ordinary numbered scale remains visible without JavaScript.',
    };
}

const foundations = /** @type {const} */ ({
  'nine-badge-demo': { exportName: 'Badge', props: { tone: 'neutral' } },
  'nine-badge-success-demo': { exportName: 'Badge', props: { tone: 'success' } },
  'nine-badge-info-demo': { exportName: 'Badge', props: { tone: 'accent' } },
  'nine-badge-warning-demo': { exportName: 'Badge', props: { tone: 'warning' } },
  'nine-badge-danger-demo': { exportName: 'Badge', props: { tone: 'danger' } },
  'nine-meter-demo': {
    exportName: 'Meter',
    props: {},
    contentNote: 'Supply label, measured value and the actual bounds.',
  },
  'nine-aspect-ratio-demo': {
    exportName: 'AspectRatio',
    props: { ratio: 16 / 9, class: 'tui-frame bg-terminal-panel' },
    contentNote: 'Place your media or content in the default slot.',
  },
  'nine-toggle-group-demo': {
    exportName: 'SegmentedControl',
    props: { multiple: false },
    contentNote: 'Supply name, legend, options and the selected option value.',
  },
  'nine-toggle-group-multiple-demo': {
    exportName: 'SegmentedControl',
    props: { multiple: true },
    contentNote: 'Supply name, legend, options and selected values as an array.',
  },
});

/** @param {string} id */
export function referenceFoundationVariant(id) {
  if (!Object.hasOwn(foundations, id)) return undefined;
  return foundations[/** @type {keyof typeof foundations} */ (id)];
}

const inputFields = /** @type {const} */ ({
  'nine-input-demo': { control: 'Input', props: {} },
  'nine-input-disabled-demo': { control: 'Input', props: { disabled: true } },
  'nine-input-error-demo': { control: 'Input', props: { 'aria-invalid': true }, message: 'error' },
  'nine-textarea-demo': { control: 'Textarea', props: { size: 'sm', rows: 2 } },
  'nine-textarea-disabled-demo': { control: 'Textarea', props: { size: 'sm', rows: 2, disabled: true } },
  'nine-textarea-error-demo': {
    control: 'Textarea',
    props: { size: 'sm', rows: 2, 'aria-invalid': true },
    message: 'error',
  },
  'uiable-input-basic': { control: 'Input', props: { type: 'text' } },
  'uiable-input-disabled': { control: 'Input', props: { type: 'email', disabled: true }, message: 'description' },
  'uiable-input-field': { control: 'Input', props: { type: 'text' }, message: 'description' },
  'uiable-input-invalid': { control: 'Input', props: { type: 'text', 'aria-invalid': true }, message: 'error' },
  'uiable-input-required': {
    control: 'Input',
    props: { type: 'text', required: true },
    message: 'description',
    requiredLabel: true,
  },
  'uiable-textarea-disabled': { control: 'Textarea', props: { size: 'sm', rows: 3, disabled: true } },
  'uiable-textarea-field': { control: 'Textarea', props: { size: 'sm', rows: 3 }, message: 'description' },
  'uiable-textarea-helper-text': { control: 'Textarea', props: { size: 'sm', rows: 3 }, message: 'description' },
  'uiable-textarea-invalid': {
    control: 'Textarea',
    props: { size: 'sm', rows: 3, 'aria-invalid': true },
    message: 'error',
  },
  'uiable-textarea-readonly': {
    control: 'Textarea',
    props: { size: 'sm', rows: 3, readonly: true },
    message: 'description',
  },
});

/** @param {string} id */
export function referenceFormField(id) {
  if (!Object.hasOwn(inputFields, id)) return undefined;
  const item = inputFields[/** @type {keyof typeof inputFields} */ (id)];
  const message = 'message' in item ? item.message : undefined;
  /** @type {"before"|"after"|undefined} */
  const position =
    id === 'uiable-textarea-field' ? 'before' : id === 'uiable-textarea-helper-text' ? 'after' : undefined;
  return {
    exportName: 'FormField',
    props: {
      appearance: /** @type {const} */ ('flow'),
      ...('requiredLabel' in item ? { required: true } : {}),
      ...(position ? { descriptionPosition: position } : {}),
    },
    control: {
      exportName: item.control,
      props: item.props,
      ...(message ? { describedBySuffix: '-' + message } : {}),
    },
    ...(message ? { message } : {}),
    contentNote: message
      ? 'Supply your label, matching forId and control id, and actual ' +
        message +
        ' text. Link the control with aria-describedby using the documented ID suffix.' +
        (position ? ' Place the helper ' + position + ' the textarea.' : '')
      : 'Supply your label, matching forId and control id, and control name.',
  };
}

/** @param {string} id */
export function referenceDateRangeSelection(id) {
  if (id === 'uiable-calendar-custom-days')
    return {
      exportName: /** @type {const} */ ('RangeCalendar'),
      variant: 'range-with-details',
      props: {
        interactiveNavigation: true,
        firstDay: /** @type {const} */ (0),
        caption: /** @type {const} */ ('dropdown'),
      },
      parts: [{ exportName: 'Card', props: {} }],
      contentNote:
        'Provide dayDetails keyed by actual ISO dates: {text, label?}. Render each daily amount, availability note or status below the date, and use label for expanded speech (e.g. USD 120 per day). Set initial and permitted dates and submit through the host’s form; the server validates the actual range and recalculates any price.',
    };
  if (id === 'uiable-date-picker-range')
    return {
      exportName: /** @type {const} */ ('DateRangePicker'),
      variant: 'date-fields',
      props: { required: true },
      contentNote:
        'Supply an actual label, starting values, optional date bounds, and separate startName and endName. Both are native date controls; check ordering and business rules on submission.',
    };
  if (id === 'nine-calendar-range-demo' || id === 'uiable-calendar-range')
    return {
      exportName: /** @type {const} */ ('RangeCalendar'),
      variant: 'range-calendar',
      props: { interactiveNavigation: true, firstDay: /** @type {const} */ (0) },
      contentNote:
        'Supply the initial month (YYYY-MM), optional existing start/end values and caller-specific field names, bounds and unavailable endpoints. Choose dates across months without replacing form values. Validate real range constraints server-side.',
    };
}

/** @param {string} id */
export function referenceCommandPalette(id) {
  if (id === 'uiable-command-invite-members')
    return {
      exportName: /** @type {const} */ ('CommandPalette'),
      variant: 'invite-members',
      props: { presentation: /** @type {const} */ ('dialog') },
      parts: ['Avatar', 'Badge', 'Label', 'Textarea', 'Checkbox'].map((exportName) => ({
        exportName,
        props: {},
      })),
      contentNote:
        'Supply actual collaborator names, roles, channels, optional portraits and current status labels. Commands point to real host-owned review screens or onboarding drafts. Selecting a result does not send an invite or grant access.',
    };
  const cases = /** @type {const} */ ({
    'nine-command-demo': { variant: 'inline', props: { presentation: 'inline' } },
    'nine-command-dialog-demo': { variant: 'global-dialog', props: { presentation: 'dialog', hotkey: true } },
    'uiable-command-basic': { variant: 'basic', props: { presentation: 'inline' } },
    'uiable-command-dialog': { variant: 'dialog', props: { presentation: 'dialog' } },
    'uiable-command-groups': { variant: 'groups', props: { presentation: 'inline' } },
    'uiable-command-scrollable': { variant: 'scrollable', props: { presentation: 'inline', resultsSize: 'compact' } },
    'uiable-command-developer-actions': { variant: 'developer-actions', props: { presentation: 'dialog' } },
    'uiable-command-search-filter': { variant: 'search-filter', props: { presentation: 'dialog', filters: true } },
    'uiable-command-shortcuts': { variant: 'shortcuts', props: { presentation: 'dialog', scopedShortcuts: true } },
    'uiable-command-with-description': { variant: 'description', props: { presentation: 'inline' } },
  });
  if (!Object.hasOwn(cases, id)) return undefined;
  const recipe = cases[/** @type {keyof typeof cases} */ (id)];
  return {
    exportName: /** @type {const} */ ('CommandPalette'),
    ...recipe,
    contentNote:
      'Supply actual navigation labels and destinations from the host. Search uses labels, keywords, descriptions, shortcuts and group names. Disabled commands cannot be triggered.' +
      (recipe.variant === 'developer-actions'
        ? ' Group real workflow destinations and quick links; add an optional marker and use each real workflow’s host route, not automatic execution on selection.'
        : recipe.variant === 'search-filter'
          ? ' Supply actual category names in group. Supply sortOptions and numeric ranks from the host (e.g., creation and update timestamps or actual popularity). Recommended keeps input order; independent native radio controls filter and reorder actual links.'
          : recipe.variant === 'shortcuts'
            ? ' Set binding to a unique letter per row for Alt+Shift activation from a visible, focused result. Editing and hidden results are excluded.'
            : recipe.variant === 'scrollable'
              ? ' A compact results area scrolls long lists.'
              : recipe.variant === 'description'
                ? ' Include real destination descriptions.'
                : recipe.variant === 'groups'
                  ? ' Put meaningful categories in command.group.'
                  : recipe.variant === 'global-dialog'
                    ? ' Enable the global opener only on one visible palette per page. Row shortcut labels are hints, not event bindings.'
                    : ''),
  };
}

const dateCases = /** @type {const} */ ({
  'nine-calendar-single-demo': ['single', { presentation: 'inline', showOutsideDays: false }],
  'nine-calendar-disabled-demo': ['bounded', { presentation: 'inline', showOutsideDays: false }],
  'uiable-calendar-basic': ['outside', { presentation: 'inline', showOutsideDays: true }],
  'uiable-calendar-booked-dates': ['booked', { presentation: 'inline', showOutsideDays: false }],
  'uiable-calendar-right-navigation': [
    'end-navigation',
    { presentation: 'inline', navigation: 'end', showOutsideDays: false },
  ],
  'uiable-calendar-time': ['time-range', { presentation: 'inline', showOutsideDays: false }],
  'uiable-date-picker-basic': ['basic', {}],
  'uiable-date-picker-disabled': ['disabled', { disabled: true }],
  'uiable-date-picker-input': ['input', {}],
  'uiable-date-picker-neutral': ['neutral', {}],
  'uiable-date-picker-time': ['time', {}],
});
/** @param {string} id */
export function referenceDateSelection(id) {
  if (!Object.hasOwn(dateCases, id)) return undefined;
  const [variant, props] = dateCases[/** @type {keyof typeof dateCases} */ (id)];
  return {
    exportName: /** @type {const} */ ('DatePicker'),
    variant,
    props,
    ...(variant === 'neutral' ? { layoutClass: 'tui-frame tui-cell-inset tui-flow' } : {}),
    ...(['time-range', 'time', 'neutral'].includes(variant)
      ? { parts: [{ exportName: 'TimePicker', props: {} }] }
      : {}),
    contentNote:
      'Pass a label and native name, and use real YYYY-MM-DD values. Keep the native field as the submitted value. Validate date constraints on the server.' +
      (variant === 'bounded'
        ? ' Pass the host min and/or max dates.'
        : variant === 'booked'
          ? ' Supply actual unavailableDates and reject unavailable dates on the server, including no-JavaScript requests.'
          : variant === 'time-range'
            ? ' Supply independently labeled and named start and end times, and validate their order on submit.'
            : variant === 'time' || variant === 'neutral'
              ? ' Supply separately labeled and named TimePicker alongside DatePicker.'
              : variant === 'input'
                ? ' Supply the editable field’s actual initial value.'
                : variant === 'disabled'
                  ? ' Disabled controls are not submitted.'
                  : ''),
  };
}

const compactCalendars = /** @type {const} */ ({
  'nine-calendar-demo': ['compact-display', { selection: 'display', showOutsideDays: true }, false],
  'nine-calendar-multiple-demo': ['compact-multiple-outside', { selection: 'multiple', showOutsideDays: true }, false],
  'uiable-calendar-caption': ['compact-caption', { selection: 'single', caption: 'dropdown' }, false],
  'uiable-calendar-multiple': ['compact-multiple-card', { selection: 'multiple' }, true],
  'uiable-calendar-presets': ['compact-presets', { selection: 'single' }, true],
  'uiable-calendar-week-numbers': ['compact-week-numbers', { selection: 'single', weekNumbers: true }, true],
});

/** @param {string} id */
export function referenceCompactCalendar(id) {
  if (id === 'uiable-calendar-hijri')
    return {
      exportName: /** @type {const} */ ('Calendar'),
      variant: 'compact-persian',
      props: { mode: /** @type {const} */ ('compact'), calendarSystem: /** @type {const} */ ('persian') },
      contentNote:
        'The original ID is Hijri, but its source uses the Persian Solar Hijri (Jalali) calendar, not lunar Hijri. Supply the actual ISO date, native name and optional limits. The RTL Persian grid and its digits only change the presentation; the native date value remains Gregorian YYYY-MM-DD with or without scripts.',
    };
  if (id === 'uiable-date-picker-dob' || id === 'uiable-date-picker-natural-language') {
    const dob = id === 'uiable-date-picker-dob';
    return {
      exportName: /** @type {const} */ ('Calendar'),
      variant: dob ? 'compact-dob' : 'compact-phrase',
      props: {
        mode: /** @type {const} */ ('compact'),
        presentation: /** @type {const} */ ('dialog'),
        ...(dob
          ? {
              caption: /** @type {const} */ ('dropdown'),
              captionYears: /** @type {const} */ ('bounded'),
              autocomplete: /** @type {const} */ ('bday'),
            }
          : {}),
      },
      contentNote: dob
        ? 'Pass actual min and max ISO dates spanning at most 150 years and set the latest permissible birth date yourself. Month/year changes only navigate; confirm commits the selected day. Send the named date only to your own host.'
        : 'Pass phraseReference as the host’s calendar date in the appropriate time zone. Accepts an explicit English phrase list or ISO dates. Arrow Down opens the same date chooser. The native named ISO input remains visible and usable without scripts. Validate data and bounds on the host.',
    };
  }
  if (id === 'uiable-calendar-dialog')
    return {
      exportName: /** @type {const} */ ('Calendar'),
      variant: 'compact-dialog',
      props: { mode: /** @type {const} */ ('compact'), presentation: /** @type {const} */ ('dialog') },
      parts: [{ exportName: 'Card', props: {} }],
      contentNote:
        'Render outside the host form and pass its form ID. Supply the actual field name, default value and bounds. Confirm commits the draft to the one native named date input; Escape or Cancel leaves the prior value intact, and Clear resets the draft. With no scripts, type or pick the date directly in the native field.',
    };
  if (!Object.hasOwn(compactCalendars, id)) return undefined;
  const [variant, props, card] = compactCalendars[/** @type {keyof typeof compactCalendars} */ (id)];
  return {
    exportName: /** @type {const} */ ('Calendar'),
    variant,
    props: { mode: /** @type {const} */ ('compact'), ...props },
    ...(card ? { parts: [{ exportName: 'Card', props: {} }] } : {}),
    contentNote:
      (props.selection === 'display'
        ? 'Pass a real YYYY-MM-DD date to show its month and adjacent dates. No selections are taken.'
        : 'Pass a real YYYY-MM-DD month anchor, a unique field name, optional initial values and date limits. The surrounding form owns the action; validate dates on the server.') +
      (props.selection === 'multiple' ? ' Read the repeated field with FormData.getAll(name).' : '') +
      (variant === 'compact-caption' ? ' Month and year dropdowns navigate without making a selection.' : '') +
      (variant === 'compact-presets'
        ? ' Supply labeled preset dates computed from the host’s calendar; each shortcut selects that date and shows its month.'
        : '') +
      (variant === 'compact-week-numbers'
        ? ' Week numbers follow US Sunday weeks by default; firstDay={1} opts into ISO Monday weeks.'
        : ''),
  };
}

const emptyCases = /** @type {const} */ ({
  'uiable-empty-avatar': [
    'avatar',
    {},
    ['Avatar', 'Button'],
    ['media', 'actions'],
    'Supply the actual person and give informative portraits a name. Link to your contact or operator details route.',
  ],
  'uiable-empty-avatar-group': [
    'avatar-group',
    {},
    ['Avatar', 'Button'],
    ['media', 'actions'],
    'Supply your real people or decorative placeholders. Name meaningful portraits or hide decorative ones as a group. Link to your members or invitation screen.',
  ],
  'uiable-empty-background': [
    'background',
    { appearance: 'background' },
    ['DotPattern', 'Button'],
    ['actions'],
    'Wrap the raised state in a decorative DotPattern with inset spacing so the texture remains visible. Link to notification settings or use a caller-wired refresh action.',
  ],
  'uiable-empty-card': [
    'card',
    { appearance: 'card' },
    ['Button'],
    ['actions'],
    'Supply real create and import destinations; keep their action labels distinct.',
  ],
  'uiable-empty-input-group': [
    'input-group',
    {},
    ['InputGroup', 'Input', 'Label', 'Button'],
    ['actions'],
    'Slot a separately labeled named search control and native submit button. Set the GET form action to the real search endpoint.',
  ],
  'uiable-empty-no-search-result': [
    'no-search-result',
    {},
    ['Button'],
    ['actions'],
    'Render only when the actual result set is empty. Clear filters with a link to the unfiltered results or the real host callback.',
  ],
  'uiable-empty-outline': [
    'outline',
    { appearance: 'outline' },
    ['Input', 'Label'],
    ['actions'],
    'Supply a labeled named native file field. To upload, associate it with a real multipart form and explicit submit action.',
  ],
  'uiable-empty-with-large-icon': [
    'with-large-icon',
    { mediaSize: 'large' },
    ['Input', 'Label'],
    ['actions'],
    'Supply a large decorative glyph or media slot and a labeled named file field. Use a real multipart form and submit action if uploading.',
  ],
});

/** @param {string} id */
export function referenceEmptyState(id) {
  if (!Object.hasOwn(emptyCases, id)) return undefined;
  const [variant, props, parts, slots, contentNote] = emptyCases[/** @type {keyof typeof emptyCases} */ (id)];
  return {
    exportName: /** @type {const} */ ('EmptyState'),
    variant,
    props,
    slots,
    contentNote,
    parts: parts.map((exportName) => ({ exportName, props: {} })),
  };
}

const comboCases = /** @type {const} */ ({
  'nine-combobox-demo': { labelMode: 'normal', autoHighlight: false },
  'nine-combobox-input-inside-popup-demo': { labelMode: 'popup-input', placement: 'popup', autoHighlight: false },
  'uiable-combobox-popup': { labelMode: 'popup-input', placement: 'popup', autoHighlight: false },
  'uiable-combobox-custom': { labelMode: 'detailed-options', optionLayout: 'details', autoHighlight: false },
  'uiable-combobox-user': { labelMode: 'operator-options', optionLayout: 'portrait', autoHighlight: false },
  'uiable-combobox-basic': { labelMode: 'normal', autoHighlight: false },
  'uiable-combobox-auto-highlight': { labelMode: 'highlight', autoHighlight: true },
  'uiable-combobox-clear': { labelMode: 'clear', autoHighlight: false },
  'uiable-combobox-disabled': { labelMode: 'disabled', autoHighlight: false, disabled: true },
  'uiable-combobox-error': { labelMode: 'no-match', autoHighlight: false },
  'uiable-combobox-invalid': { labelMode: 'invalid', autoHighlight: false, required: true },
  'uiable-combobox-autocomplete': { labelMode: 'inline', autoHighlight: true, inlineCompletion: true },
  'uiable-combobox-groups': { labelMode: 'groups', autoHighlight: false },
  'uiable-combobox-input-group': { labelMode: 'framed-groups', autoHighlight: false, controlAppearance: 'framed' },
});

/** @param {string} id */
export function referenceComboBox(id) {
  if (!Object.hasOwn(comboCases, id)) return undefined;
  const { labelMode, ...props } = comboCases[/** @type {keyof typeof comboCases} */ (id)];
  return {
    exportName: /** @type {const} */ ('ComboBox'),
    props,
    variant: labelMode,
    contentNote:
      'Pass a label, unique name, array of caller options with stable values, and the actual selected value. Native select is the no-script fallback.' +
      (labelMode === 'clear'
        ? ' Pass clearLabel to enable a native button that resets the choice.'
        : labelMode === 'no-match'
          ? ' Supply emptyMessage relevant to the caller dataset.'
          : labelMode === 'invalid'
            ? ' Pass the actual host validation error via error; it is shown and associated with the control. Clear it after host revalidation.'
            : labelMode === 'inline'
              ? ' Typing a prefix selects the suggested suffix inline. Enter or choosing an option commits the stable value; blur does not commit.'
              : labelMode === 'groups' || labelMode === 'framed-groups'
                ? ' Put actual category names on option.group. The list announces groups, and the native select preserves them.'
                : labelMode === 'highlight'
                  ? ' The first matching enabled option is highlighted, but nothing is submitted until committed.'
                  : labelMode === 'popup-input'
                    ? ' The trigger displays the committed option; an accessible popover contains a separate search field. Closing it without choosing preserves the committed value.'
                    : labelMode === 'detailed-options'
                      ? ' Give each option a real label and description, such as continent and ISO code. Both are searchable; submit the stable caller value.'
                      : labelMode === 'operator-options'
                        ? ' Set option.image and option.initials for a decorative portrait with a fallback. Use option.label for the name and option.description for the role.'
                        : ''),
  };
}

const searchableMultiCases = /** @type {const} */ ({
  'nine-combobox-multiple-demo': ['searchable-languages', 'check'],
  'nine-combobox-creatable-demo': ['creatable-labels', 'check'],
  'uiable-combobox-multiple': ['searchable-frameworks', 'check'],
  'uiable-combobox-with-checkbox': ['searchable-checklist', 'box'],
});

/** @param {string} id */
export function referenceSearchableMultiSelect(id) {
  if (!Object.hasOwn(searchableMultiCases, id)) return undefined;
  const [variant, optionIndicator] = searchableMultiCases[/** @type {keyof typeof searchableMultiCases} */ (id)];
  return {
    exportName: /** @type {const} */ ('MultiSelect'),
    variant,
    props: {
      searchable: true,
      optionIndicator,
      ...(variant === 'creatable-labels' ? { creatable: true, createdValuePrefix: 'new:' } : {}),
    },
    contentNote:
      'Pass a named field, real options with unique stable values and optional selected values. Filtering does not change selection. Choose or remove values independently; the named native select submits repeated values and also works without scripts.' +
      (optionIndicator === 'box'
        ? ' Checkbox marks reflect listbox selection without nesting controls.'
        : variant === 'creatable-labels'
          ? ' Confirm a new draft in the native dialog. The confirmed string joins the native options and submits with the caller-supplied prefix. The host determines whether it is saved.'
          : ''),
  };
}

const formCompositions = /** @type {const} */ ({
  'nine-input-with-icons-demo': [
    'password-icons',
    ['InputGroup', 'Label', 'Button'],
    'Put a decorative glyph in before and a type=button reveal action in after. Connect aria-controls to the named password Input and toggle its native type and Show/Hide text.',
  ],
  'uiable-input-button-group': [
    'search-framed',
    ['Label', 'Button'],
    'Use a named search field and an explicit submit button in a framed inline row. Put them in a search form with a real GET destination.',
  ],
  'uiable-input-fieldgroup': [
    'fieldgroup',
    ['Label', 'Button'],
    'Wrap the required name and email fields in a fieldset with a legend. Use independent labels and names, and native submit and reset buttons.',
  ],
  'uiable-input-form': [
    'form',
    ['Label', 'Select', 'Button'],
    'Compose name, email, optional phone and a labeled Select with real country choices. Use native constraints and send values to your actual POST form action.',
  ],
  'uiable-input-grid': [
    'grid',
    ['Label'],
    'Put real independently labeled and named fields in the wrapping grid; do not use a placeholder as a label.',
  ],
  'uiable-input-inline': [
    'search-inline',
    ['Label', 'Button'],
    'Place a labeled search field next to a type=submit Button and supply a real GET destination. Keep the editable field first in DOM order.',
  ],
  'uiable-input-range': [
    'numeric-range',
    ['Label', 'Slider'],
    'Use one named number field as the value of record. Match min, max, step and initial value on its separately labeled unnamed Slider. Sync valid numeric input and arrow/pointer range changes in both directions, and resync after reset. Hide the optional slider until the binding is active so the number field works alone without script.',
  ],
  'uiable-input-validation': [
    'validation',
    ['Label', 'Button'],
    'Use native required and pattern constraints for the real host policy, persistent linked text, and current inline rule results. If offering reveal, wire a type=button to the password input via aria-controls. Do not log or echo the secret.',
  ],
});

/** @param {string} id */
export function referenceNativeFormComposition(id) {
  if (!Object.hasOwn(formCompositions, id)) return undefined;
  const [variant, parts, contentNote] = formCompositions[/** @type {keyof typeof formCompositions} */ (id)];
  return {
    exportName: /** @type {const} */ ('Input'),
    variant,
    layoutClass:
      variant === 'grid'
        ? 'grid grid-cols-[repeat(auto-fit,minmax(min(100%,10ch),1fr))] gap-2'
        : variant === 'search-framed'
          ? 'grid grid-cols-[minmax(0,1fr)_auto] tui-frame'
          : variant === 'search-inline'
            ? 'grid grid-cols-[minmax(0,1fr)_auto]'
            : 'tui-flow',
    props: variant.startsWith('search-')
      ? { type: /** @type {const} */ ('search'), required: true }
      : variant === 'numeric-range'
        ? { type: /** @type {const} */ ('number') }
        : variant === 'validation' || variant === 'password-icons'
          ? { type: /** @type {const} */ ('password') }
          : {},
    parts: parts.map((exportName) => ({
      exportName,
      props: {},
    })),
    contentNote,
  };
}

const radioCases = /** @type {const} */ ({
  'nine-radio-group-demo': {},
  'nine-radio-group-disabled-demo': { disabled: true },
  'uiable-radio-group-box': { appearance: 'card' },
  'uiable-radio-group-choice-card': { appearance: 'card' },
  'uiable-radio-group-description': { appearance: 'card' },
  'uiable-radio-group-list': { appearance: 'list' },
  'uiable-radio-group-disabled': { disabled: true },
  'uiable-radio-group-fieldset': {},
  'uiable-radio-group-invalid': { invalid: true },
  'uiable-radio-group-sizes': { orientation: 'horizontal' },
});
/** @param {string} id */
export function referenceEnhancedSelect(id) {
  if (id === 'uiable-select-align-item')
    return {
      exportName: /** @type {const} */ ('Select'),
      variant: 'selected-row-alignment',
      props: { pickerAlignment: /** @type {const} */ ('selected') },
      parts: [{ exportName: 'Switch', props: { checked: true } }],
      contentNote:
        'Supply two to eight short, flat richOptions and a named single select. Set alignmentControl to the ID of the optional native Switch. The selected row centers on the trigger when space allows, otherwise the picker stays on screen. With unsupported browsers, small viewports, or no script, the ordinary native picker remains available.',
    };
  const cases = /** @type {const} */ ({
    'nine-select-with-custom-value-demo': 'portrait',
    'uiable-select-clearable': 'clearable',
    'uiable-select-multi': 'tags',
    'uiable-select-with-icons': 'icons',
    'uiable-select-with-status': 'status',
    'uiable-select-with-users': 'users',
  });
  if (!Object.hasOwn(cases, id)) return undefined;
  const variant = cases[/** @type {keyof typeof cases} */ (id)];
  if (variant === 'tags')
    return {
      exportName: /** @type {const} */ ('MultiSelect'),
      variant,
      props: { removableTags: true },
      contentNote:
        'Supply actual named options and selected values. The native list submits repeated values; removable tags reflect its real selection. Use the native list without JavaScript.',
    };
  return {
    exportName: /** @type {const} */ ('Select'),
    variant,
    props: {},
    contentNote:
      variant === 'clearable'
        ? 'Supply a named optional select with an enabled empty option and a descriptive clearLabel. The clear action updates the native value and returns focus.'
        : 'Supply caller-owned richOptions with readable labels, stable values and decorative images, glyphs or status markers. The native picker mirrors selected content on supporting browsers and falls back to native text options.',
  };
}

const selectCases = /** @type {const} */ ({
  'uiable-native-select-disabled': { disabled: true },
  'uiable-native-select-invalid': { 'aria-invalid': true },
  'uiable-select-disabled': { disabled: true },
  'uiable-select-groups': {},
  'uiable-select-invalid': { 'aria-invalid': true },
  'uiable-select-scrollable': {},
  'uiable-native-select-groups': {},
});

const checkboxCollections = /** @type {const} */ ({
  'uiable-checkbox-colors': {
    variant: 'tones',
    tones: ['success', 'info', 'warning', 'danger'],
    note: 'Render checked controls with the supplied semantic tones. Use actual labels and named values; color is not a status label.',
  },
  'uiable-checkbox-size': {
    variant: 'sizes',
    sizes: ['sm', 'md', 'lg'],
    note: 'Pass the supplied controlSize values; the label keeps the same target size. Supply the actual labels and named values.',
  },
  'uiable-checkbox-list': {
    variant: 'list',
    rowClass: 'tui-frame tui-cell-inset',
    note: 'Place each labeled, named Checkbox in a framed li inside a ul. Use your list values and initialized selection.',
  },
});

/** @param {string} id */
export function referenceCheckboxCollection(id) {
  if (id === 'uiable-checkbox-table' || id === 'uiable-checkbox-todo-list') {
    const layout = id === 'uiable-checkbox-table' ? /** @type {const} */ ('table') : /** @type {const} */ ('tasks');
    return {
      exportName: /** @type {const} */ ('CheckboxGroup'),
      variant: layout,
      props: { layout },
      contentNote:
        layout === 'table'
          ? 'Supply named stable row values and actual row labels and details. Use tableLabels for real headers, and an optional selectAllLabel for the native mixed selection control. Disabled rows stay unchanged.'
          : 'Supply stable task values and actual completion states. The enhanced native progress reflects checked rows. For clear-completed, supply clearCompleted with your real submit intent and handle the selected values at your own endpoint. Individual checkboxes submit without JavaScript.',
    };
  }
  if (!Object.hasOwn(checkboxCollections, id)) return undefined;
  const { note, ...recipe } = checkboxCollections[/** @type {keyof typeof checkboxCollections} */ (id)];
  return {
    ...recipe,
    exportName: /** @type {const} */ ('Checkbox'),
    props: {},
    contentNote: note,
  };
}

/** @param {string} id */
export function referenceNativeSelection(id) {
  if (id === 'uiable-radio-group-colors')
    return {
      exportName: /** @type {const} */ ('Radio'),
      variant: 'tone-swatches',
      props: { appearance: /** @type {const} */ ('swatch'), orientation: /** @type {const} */ ('horizontal') },
      contentNote:
        'Use one labeled, named native Radio group. Provide actual theme color choices with stable values, visible labels and semantic tone keys. The checked marker is not color-dependent. The app owns applying and storing the selected value.',
    };
  if (id === 'uiable-radio-fields')
    return {
      exportName: /** @type {const} */ ('Radio'),
      variant: 'field-compositions',
      props: {},
      contentNote:
        'Compose independently named native Radio fieldsets for simple and descriptive choices, long full-row labels (appearance card), server-invalid choices with persistent error, disabled settings, per-option tone and controlSize, and a group with optional animated change. Supply actual option values, labels, stored selections and applicable validation from the host; only enabled selections submit.',
    };
  if (Object.hasOwn(radioCases, id)) {
    return {
      exportName: 'Radio',
      props: radioCases[/** @type {keyof typeof radioCases} */ (id)],
      contentNote:
        'Supply name, legend, options, and the actual value. To show a validation error supply id and error.',
    };
  }
  if (Object.hasOwn(selectCases, id)) {
    return {
      exportName: 'Select',
      props: selectCases[/** @type {keyof typeof selectCases} */ (id)],
      contentNote:
        'Supply label, name, and the actual option or optgroup markup in the default slot.' +
        (id.endsWith('invalid')
          ? ' Link persistent error text with aria-describedby and clear aria-invalid when corrected.'
          : '') +
        (id.endsWith('scrollable')
          ? ' Supply the full set of choices; the browser scrolls its native popup without replacing keyboard support.'
          : ''),
    };
  }
  if (id === 'nine-checkbox-group-demo' || id === 'uiable-checkbox-indeterminate')
    return {
      exportName: /** @type {const} */ ('CheckboxGroup'),
      props: { framedOptions: id === 'uiable-checkbox-indeterminate' },
      contentNote:
        'Supply name, legend, options, actual values, and a visible selectAllLabel. A partial enabled selection appears mixed. Disabled values are not changed or submitted; the select-all control is not submitted. Without JavaScript, use the individual checkboxes.',
    };
  if (id === 'uiable-checkbox-group')
    return {
      exportName: 'CheckboxGroup',
      props: {},
      contentNote: 'Supply name, legend, options and current values.',
    };
  return undefined;
}

const inputGroupCases = /** @type {const} */ ({
  'uiable-input-group-button': {
    variant: 'copy-search',
    parts: ['Input', 'Label', 'Button'],
    note: 'Use a labeled read-only Input and an explicit Copy button wired to the actual value. Announce clipboard success only after writing; offer manual selection on failure. Use native GET for the separate search row.',
  },
  'uiable-input-group-chat-message': {
    variant: 'message',
    props: { stackAfter: true },
    parts: ['Textarea', 'Input', 'Label', 'Button'],
    note: 'Place a titled, named message body in the field, with a labeled native file input in before and an explicit submit in after. Host a real multipart POST destination for sending; a local preview must not imply delivery.',
  },
  'uiable-input-group-label': {
    variant: 'integrated-label',
    parts: ['Input', 'Label', 'Tooltip'],
    note: 'Place the actual Label in before, with for matching the named Input id. Keep necessary instructions in persistent text linked by aria-describedby; tooltip copy is supplemental.',
  },
  'uiable-input-group-tooltip': {
    variant: 'tooltips',
    parts: ['Input', 'Label', 'Tooltip'],
    note: 'Use typed, labeled controls and a focusable Tooltip add-on after each field. Tooltip help is supplemental to persistent linked instructions. Keep Escape dismissal available.',
  },
  'uiable-input-group-with-buttons': {
    variant: 'submit-intents',
    parts: ['Input', 'Label', 'Button'],
    note: 'Compose real form actions with type=submit and distinct name/value submitter intents. Style primary, outline or secondary without changing native submit behavior.',
  },
  'uiable-input-group-with-tooltip': {
    variant: 'metadata',
    parts: ['Input', 'Label', 'Tooltip', 'Menu'],
    note: 'Use a focusable Tooltip for supplemental help, a native Menu with real destinations, and a disclosure for longer details. Link persistent help to each named control.',
  },
  'uiable-input-group-block-end': {
    props: { stackAfter: true },
    parts: ['Input', 'Textarea', 'Button'],
    note: 'Put the applicable currency unit or real form submit action in after. Label the field and associate its unit as a description. The after slot sits below the field without reordering Tab.',
  },
  'uiable-input-group-custom': {
    parts: ['Textarea', 'Button'],
    note: 'Put a named autosize Textarea in the default slot and a type=button preview action in after. Bind it to render the actual value as text.',
  },
  'uiable-input-group-dropdown': {
    parts: ['Input', 'Menu', 'Select'],
    note: 'Supply a labeled filename Input with a Menu in after using class tui-input-group-menu and actual navigation destinations. For the scoped search row, put a labeled named Select in before and a named search Input in the default slot.',
  },
  'uiable-input-group-in-card': {
    parts: ['Input', 'Textarea', 'Button'],
    note: 'Use a titled section with tui-frame tui-cell-inset tui-flow, a real email field, an optional URL scheme prefix linked to the input, and a labeled notes field with a host preview action.',
  },
  'uiable-input-group-inline-end': {
    parts: ['Input', 'Button'],
    note: 'Put a password Input in the default slot and a type=button toggle in after. Set aria-controls to the unique input ID and use a real handler to switch password/text and update the Show/Hide label. Keep the password masked initially.',
  },
  'uiable-input-group-textarea': {
    parts: ['Textarea', 'Button'],
    note: 'Put a labeled, named Textarea in the default slot and a type=button preview action in after. Render the actual input as text, never execute it as code.',
  },
  'uiable-input-group-textarea-examples': {
    parts: ['Textarea', 'Button'],
    note: 'Compose editable, server-invalid, disabled and read-only Textarea rows. Link the invalid row to persistent error text; on editable rows wire after to preview the real value.',
  },
  'uiable-input-group-basic': {
    parts: ['Input'],
    note: 'Use size sm on each Input. Set disabled on unavailable controls and link aria-invalid controls to error text via aria-describedby.',
  },
  'uiable-input-group-block-start': {
    parts: ['Input', 'Textarea'],
    note: 'In a tui-flow stack place a Label, then instructions in tui-frame tui-cell-inset, then InputGroup containing a size sm Input or Textarea. Link the control and instructions with aria-describedby.',
  },
  'uiable-input-group-inline-start': { parts: ['Input'], note: 'Use a search Input and a decorative glyph in before.' },
  'uiable-input-group-icon': {
    parts: ['Input'],
    note: 'Place a decorative icon in before. Give search, email, or text controls their own label.',
  },
  'uiable-input-group-kbd': {
    parts: ['Input', 'KeyChord'],
    note: 'Use a search Input and place the actual shortcut in after. A visual key hint does not register a keyboard shortcut.',
  },
  'uiable-input-group-spinner': {
    parts: ['Input', 'Spinner'],
    note: 'Place a labeled Spinner in after while a real operation is pending. The host owns loading state.',
  },
  'uiable-input-group-text': {
    parts: ['Input', 'Textarea'],
    note: 'Place applicable units, a URL prefix, or optional-field copy in before or after. The editable control stays in the default slot.',
  },
  'uiable-input-group-with-addons': {
    parts: ['Input'],
    note: 'Place the prefix or decorative glyph in before and optional-field copy in after.',
  },
  'uiable-input-group-with-kbd': {
    parts: ['Input', 'KeyChord'],
    note: 'Place the app’s shortcut in after and its search or text control in the default slot.',
  },
});

/** @param {string} id */
export function referenceInputGroup(id) {
  if (!Object.hasOwn(inputGroupCases, id)) return undefined;
  const row = inputGroupCases[/** @type {keyof typeof inputGroupCases} */ (id)];
  const { parts, note } = row;
  return {
    exportName: 'InputGroup',
    props: 'props' in row ? row.props : {},
    parts: parts.map((exportName) => ({
      exportName,
      props: {},
    })),
    slots: ['before', 'after'],
    ...('variant' in row ? { variant: row.variant } : {}),
    contentNote: 'Supply your named control and its label. ' + note,
  };
}

const avatarCases = /** @type {const} */ ({
  'nine-avatar-demo': 'image',
  'nine-avatar-group-demo': 'group',
  'nine-avatar-sizes-demo': 'sizes',
  'nine-avatar-with-fallback-demo': 'fallback',
  'uiable-avatar-badge': 'badge',
  'uiable-avatar-badge-icon': 'badge-icon',
  'uiable-avatar-basic': 'image',
  'uiable-avatar-counter-indicator': 'counter',
  'uiable-avatar-fallback': 'fallback',
  'uiable-avatar-dropdown': 'account-dropdown',
  'uiable-avatar-group-tooltip': 'group-tooltip',
  'uiable-avatar-group': 'group',
  'uiable-avatar-group-count': 'group-count',
  'uiable-avatar-group-count-icon': 'group-count-icon',
  'uiable-avatar-placeholder-icon': 'placeholder',
  'uiable-avatar-size': 'sizes',
});

const avatarNotes = /** @type {const} */ ({
  image: 'Supply the portrait src, its accessible alt, and initials for an unavailable image.',
  fallback: 'Omit src and supply initials plus a full aria-label for each person.',
  sizes: 'Render the same named portrait with size sm, md, or lg.',
  group: 'Render caller-owned people in a labeled list with one Avatar per list item.',
  'account-dropdown':
    'Slot one decorative, non-interactive caller Avatar into Menu trigger. Give Menu a stable accessible account name, real Profile/Billing/Settings destinations and a separate sign-out action secured by a real host POST form, or link to a real confirmation screen. Choose the Menu alignment for the surrounding header.',
  'group-tooltip':
    'Render a labeled list of actual member profile destinations. Each linked Avatar gets the real member name and portrait or initials. Wrap each in a visual-only Tooltip with the same name, placement bottom and align start. The optional name label is not a second tab stop or a duplicate spoken description.',
  'group-count':
    'Render the visible people in a labeled list. Put remaining people in native details, with the real overflow count in summary.',
  'group-count-icon':
    'Render the visible people in a labeled list. Use a decorative icon and actual overflow count in a native details summary; put the remaining people inside it.',
  badge: 'Place a success Badge next to Avatar with the caller’s real status.',
  'badge-icon': 'Place a success Badge next to Avatar with status text and a decorative icon.',
  counter: 'Use a warning Badge next to each Avatar with the caller’s unread count and its unit.',
  placeholder: 'Omit src, give Avatar a full aria-label, and supply the decorative icon in fallback.',
});

/** @param {string} id */
export function referenceAvatar(id) {
  if (!Object.hasOwn(avatarCases, id)) return undefined;
  const variant = avatarCases[/** @type {keyof typeof avatarCases} */ (id)];
  const tone = variant === 'counter' ? 'warning' : 'success';
  return {
    exportName: 'Avatar',
    props: {},
    variant,
    contentNote: avatarNotes[variant],
    ...(variant === 'placeholder' ? { slots: ['fallback'] } : {}),
    ...(variant === 'account-dropdown'
      ? {
          parts: [{ exportName: 'Menu', props: { appearance: 'portrait' }, slots: ['trigger'] }],
        }
      : {}),
    ...(variant === 'group-tooltip'
      ? {
          parts: [
            {
              exportName: 'Tooltip',
              props: { visualOnly: true, placement: 'bottom', align: 'start' },
            },
          ],
        }
      : {}),
    ...(['badge', 'badge-icon', 'counter'].includes(variant)
      ? { parts: [{ exportName: 'Badge', props: { tone } }] }
      : {}),
  };
}

/** @param {string} id */
export function referenceEmojiGrid(id) {
  if (id === 'nine-autocomplete-row-demo')
    return {
      exportName: /** @type {const} */ ('EmojiPicker'),
      variant: 'avatar-autocomplete-grid',
      props: {
        layout: /** @type {const} */ ('grid'),
        presentation: /** @type {const} */ ('popover'),
        navigation: /** @type {const} */ ('combobox'),
        triggerAppearance: /** @type {const} */ ('square-glyph'),
      },
      contentNote:
        'Supply grouped avatar glyphs with labels, search keywords and a native field name. The editable combobox keeps DOM focus while arrow keys move its active grid cell. Enter chooses the native value, updates the square avatar trigger and closes; Escape preserves the previous choice. No-script visits get the native select.',
    };
  if (id !== 'nine-emoji-picker-demo' && id !== 'nine-emoji-picker-popover-demo') return undefined;
  const popup = id === 'nine-emoji-picker-popover-demo';
  return {
    exportName: /** @type {const} */ ('EmojiPicker'),
    variant: popup ? 'grid-popover' : 'grid-inline',
    props: {
      layout: /** @type {const} */ ('grid'),
      presentation: popup ? /** @type {const} */ ('popover') : /** @type {const} */ ('inline'),
    },
    contentNote:
      'Supply labeled glyphs, optional category names and search keywords, and a native field name. The search and arrow-key grid choose the actual glyph; the native select stays available without script or popover support.' +
      (popup
        ? ' Choosing a glyph closes the picker and updates the trigger; Escape leaves the value unchanged.'
        : ' Selection updates the current value without submitting the form.'),
  };
}

/** @param {string} id */
export function referenceApplicationMenus(id) {
  const cases = /** @type {const} */ ({
    'nine-context-menu-demo': ['ContextMenu', 'context-menu', 'context-actions'],
    'nine-menubar-demo': ['MenuBar', 'menu-bar', 'editor-menubar'],
    'nine-dropdown-menu-demo': ['Menu', 'menu', 'media-menu'],
  });
  if (!Object.hasOwn(cases, id)) return undefined;
  const [exportName, , variant] = cases[/** @type {keyof typeof cases} */ (id)];
  return {
    exportName,
    variant,
    props: {},
    contentNote:
      variant === 'editor-menubar'
        ? 'Pass actionGroups for local File, Edit, View and Help commands. Menu links and named form submits stay native; the host handles questui:menu-action. Changes affect only the editor and view they control.'
        : 'Pass actions with stable keys, actual destinations or native form intents. Handle questui:menu-action with caller-owned state. ' +
          (variant === 'media-menu'
            ? 'Use actual media, sorting and playlist state.'
            : 'Place the context target in the default slot. Use right-click, Shift+F10 or the visible menu button.'),
  };
}

/** @param {string} id */
export function referenceToolbar(id) {
  if (id !== 'nine-toolbar-demo' && id !== 'nine-toolbar-file-explorer-demo') return undefined;
  const explorer = id === 'nine-toolbar-file-explorer-demo';
  return {
    exportName: /** @type {const} */ ('Toolbar'),
    variant: explorer ? 'file-explorer-toolbar' : 'brief-toolbar',
    props: { compact: true, navigation: /** @type {const} */ ('roving') },
    parts: (explorer
      ? ['Button', 'Clipboard', 'Input', 'Label', 'Menu', 'Popover']
      : ['Button', 'Label', 'Popover', 'SegmentedControl', 'Select', 'Textarea']
    ).map((exportName) => ({
      exportName,
      props: {},
    })),
    contentNote: explorer
      ? 'Use a command toolbar for grid/list, and keep editable search outside the roving group. Supply actual files, named file actions, a shareable location and real open destinations. The catalog creates drafts locally only; production apps provide their own persistence.'
      : 'Supply independent named modes, real output choices and a host-owned template. Save is explicit. Keep editable controls outside the roving command group so editing keys remain native; connect your real form action on the host.',
  };
}

/** @param {string} id */
export function referenceWayfinding(id) {
  if (id === 'nine-navigation-menu-demo')
    return {
      exportName: /** @type {const} */ ('Navigation'),
      variant: 'section-cards',
      props: { orientation: /** @type {const} */ ('horizontal') },
      contentNote:
        'Pass labeled sections with real hrefs and readable descriptions, plus standalone destinations in items. Ordinary website navigation, not an ARIA app menu. Disclosure links are available without scripts; Tab follows document order and Escape closes the open section when enhanced.',
    };
  if (id === 'nine-tooltip-demo')
    return {
      exportName: /** @type {const} */ ('Tooltip'),
      variant: 'linked-icon-help',
      props: { placement: /** @type {const} */ ('bottom'), align: /** @type {const} */ ('start') },
      parts: [{ exportName: 'Button', props: { iconOnly: true, size: 'sm', variant: 'outline' } }],
      contentNote:
        'Use the real destination as a named icon link for pointer and keyboard. Keep supplementary text noninteractive in the Tooltip; the upstream link has been moved to the trigger so the destination is not trapped inside a tooltip.',
    };
  if (id === 'nine-breadcrumbs-demo' || id === 'nine-breadcrumbs-custom-separator-demo')
    return {
      exportName: /** @type {const} */ ('BreadCrumbs'),
      props: { separator: id === 'nine-breadcrumbs-custom-separator-demo' ? '/' : '›', overflowAfter: 0 },
      slots: ['overflow'],
      parts: [{ exportName: 'Menu', props: {} }],
      contentNote:
        'Pass your ordered visible ancestor links and current page item. Put a labeled Menu with actual intervening hierarchy links in the overflow slot; it expands as a native disclosure. The separator is decorative.',
    };
  if (id === 'nine-scroll-area-demo' || id === 'nine-scroll-area-horizontal-demo') {
    const horizontal = id === 'nine-scroll-area-horizontal-demo';
    return {
      exportName: /** @type {const} */ ('ScrollView'),
      props: {
        axis: horizontal ? /** @type {const} */ ('horizontal') : /** @type {const} */ ('vertical'),
        rows: horizontal ? 6 : 7,
        class: 'tui-frame tui-cell-inset',
      },
      rowClass: 'tui-frame tui-cell-inset',
      listClass: horizontal ? 'flex w-max gap-2' : 'tui-flow',
      slots: ['default'],
      contentNote:
        'Give the focusable region its actual label. Render your content in its reusable default slot; for a list use the supplied list and row classes. Native keyboard, wheel, and touch scrolling work without script.',
    };
  }
  return undefined;
}

const ratioCases = /** @type {const} */ ({
  'uiable-aspect-ratio-cinematic': { ratio: 21 / 9, class: 'tui-frame bg-terminal-panel' },
  'uiable-aspect-ratio-portrait': { ratio: 3 / 4, class: 'tui-frame bg-terminal-panel', style: 'max-inline-size:18ch' },
  'uiable-aspect-ratio-square': { ratio: 1, class: 'tui-frame bg-terminal-panel' },
});

const separatorCases = /** @type {const} */ ({
  'nine-separator-demo': {
    props: {},
    note: 'Use a horizontal Separator between rows and vertical Separator elements between inline items.',
  },
  'uiable-separator-menu': {
    props: { presentation: 'menu' },
    note: 'Supply actual menu groups with optional headings and native links. Mark the current destination with current true; decorative dividers are excluded from the accessibility tree.',
  },
  'uiable-separator-stats': {
    props: { presentation: 'stats' },
    note: 'Supply a visible surrounding heading or accessible label plus actual metric labels and values. The native definition list preserves reading order; decorative dividers switch orientation as the container narrows.',
  },
  'uiable-separator-list': {
    props: {},
    note: 'In a labeled list, insert a horizontal Separator before every item after the first.',
  },
  'uiable-separator-vertical': {
    props: { vertical: true },
    note: 'Place the rule between inline siblings in a wrapping flex row with stretched items.',
  },
  'uiable-separator-with-text': {
    props: {},
    note: 'Provide meaningful label text. To vary the rule, pass line="dashed" or align="end".',
  },
});

/** @param {string} id */
export function referenceLayout(id) {
  if (Object.hasOwn(ratioCases, id)) {
    return {
      exportName: /** @type {const} */ ('AspectRatio'),
      props: ratioCases[/** @type {keyof typeof ratioCases} */ (id)],
      contentNote:
        'Provide the actual image, diagram or media in the default slot. Give the media its own accessible description, and add an optional figure caption.',
    };
  }
  if (Object.hasOwn(separatorCases, id)) {
    const { props, note } = separatorCases[/** @type {keyof typeof separatorCases} */ (id)];
    return { exportName: /** @type {const} */ ('Separator'), props, contentNote: note };
  }
  if (id === 'uiable-skeleton-text' || id === 'nine-skeleton-demo') {
    const overview = id === 'nine-skeleton-demo';
    return {
      exportName: /** @type {const} */ ('Skeleton'),
      props: { lines: overview ? 4 : 5 },
      ...(overview
        ? {
            parts: [
              {
                exportName: 'AspectRatio',
                props: {
                  ratio: 16 / 9,
                  class: 'tui-frame bg-terminal-raised',
                  'aria-hidden': /** @type {const} */ ('true'),
                },
              },
            ],
          }
        : {}),
      contentNote: overview
        ? 'Place the decorative AspectRatio placeholder above the lines. Supply the real loading label and remove the skeleton when content arrives.'
        : 'Supply the real loading label. Keep the loading region busy until its actual content arrives, then replace the skeleton.',
    };
  }
  return undefined;
}

const chartCases = /** @type {const} */ ({
  'nine-chart-bar-demo': {
    exportName: 'SeriesChart',
    props: { presentation: 'grouped-bar' },
    contentNote:
      'Pass your series keys/labels and category rows. Bars share one zero baseline and scale; missing values do not become zero.',
  },
  'nine-chart-radar-demo': {
    exportName: 'RadarChart',
    props: {},
    contentNote:
      'Provide at least three caller-named axes, a common maximum, and primaryLabel/comparisonLabel. Set row.value and comparisonValue for each axis. An incomplete comparison stays in the data table without an invented polygon.',
  },
  'nine-chart-radial-bar-demo': {
    exportName: 'DonutChart',
    props: { mode: 'independent' },
    contentNote:
      'Give each ring a real label and measured value with a shared positive max and optional unit. Independent rings are not additive shares.',
  },
  'nine-chart-demo': {
    exportName: 'BarChart',
    props: { orientation: 'vertical', showScale: true },
    contentNote: 'Supply a descriptive label and your category/value rows. The numeric scale is shown.',
  },
  'nine-chart-area-demo': {
    exportName: 'AreaChart',
    props: {},
    contentNote: 'Supply a label and your ordered label/value samples. The chart also provides a native data table.',
  },
  'nine-chart-line-demo': {
    exportName: 'SeriesChart',
    props: { inspect: true },
    contentNote:
      'Supply your series keys/labels and ordered sample rows keyed by series. Inspection works with the arrow keys.',
  },
  'nine-chart-pie-demo': {
    exportName: 'PieChart',
    props: {},
    contentNote:
      'Supply your categorical labels and nonnegative values. The chart computes shares and includes a data table.',
  },
  'nine-chart-scatter-demo': {
    exportName: 'ScatterPlot',
    props: {},
    contentNote: 'Supply your label, axis labels and coordinate pairs. Optional point labels appear in the data table.',
  },
});

/** @param {string} id */
export function referenceChart(id) {
  return Object.hasOwn(chartCases, id) ? chartCases[/** @type {keyof typeof chartCases} */ (id)] : undefined;
}

const keyboardNotes = /** @type {const} */ ({
  'nine-kbd-demo': 'Pass the ordered key labels as keys and place the chord beside the name of the action.',
  'uiable-kbd-arrow-keys': 'Use one KeyChord per directional shortcut and group the chords in a wrapping row.',
  'uiable-kbd-function-keys': 'Pass the function key and any modifier as an ordered array for each shortcut.',
  'uiable-kbd-group': 'Render a wrapping group of KeyChord elements; each receives its own ordered keys array.',
  'uiable-kbd-shortcut-keys':
    'Use a description list of action names and KeyChord elements with the real assigned keys.',
});

const keyboardButton = { exportName: 'Button', props: { variant: 'outline', size: 'sm' } };
const keyChord = { exportName: 'KeyChord', props: {} };

/** @param {string} id */
export function referenceTimeline(id) {
  const cases = /** @type {const} */ ({
    'uiable-timeline-basic': {
      variant: 'basic',
      props: {},
      note: 'Supply a label and events in chronological order, with real titles, timestamps and details.',
    },
    'uiable-timeline-collapsible': {
      variant: 'collapsible',
      props: { collapsible: true },
      note: 'Supply actual event details and set open on entries that should start expanded. Each native disclosure can open independently without script.',
    },
    'uiable-timeline-horizontal': {
      variant: 'horizontal',
      props: { layout: /** @type {const} */ ('horizontal'), showStatus: true },
      note: 'Supply ordered milestones and meaningful date labels and datetime values. The single horizontal rail scrolls on small screens and stays in chronological reading order.',
    },
    'uiable-timeline-status': {
      variant: 'status',
      props: { showStatus: true },
      note: 'Supply real event states and optionally human-readable state labels. For retry, supply a named native submit action linked to a caller-owned form. The host changes state only after the operation outcome.',
    },
  });
  if (!Object.hasOwn(cases, id)) return;
  const { variant, props, note } = cases[/** @type {keyof typeof cases} */ (id)];
  return {
    exportName: /** @type {const} */ ('Timeline'),
    variant,
    props,
    contentNote: note,
  };
}

/** @param {string} id */
export function referenceComposition(id) {
  if (Object.hasOwn(keyboardNotes, id))
    return {
      ...keyChord,
      contentNote:
        keyboardNotes[/** @type {keyof typeof keyboardNotes} */ (id)] +
        ' Keycaps describe the action; they do not register shortcuts.',
    };
  if (id === 'uiable-kbd-button')
    return {
      ...keyboardButton,
      parts: [keyChord],
      contentNote:
        'Place a KeyChord with the correct key labels inside the Button. Supply an accessible action name and the actual href or native form action; the keycaps are only a hint.',
    };
  if (id === 'uiable-kbd-tooltip')
    return {
      exportName: 'Tooltip',
      props: {},
      slots: ['content'],
      parts: [keyboardButton, keyChord],
      contentNote:
        'Put an actual named action or destination in the trigger slot. Put concise explanatory text and a non-interactive KeyChord using the real key labels in the content slot. Supply matching plain fallback text. Keycaps do not register a shortcut.',
    };
  if (id === 'uiable-kbd-input-group')
    return {
      exportName: 'InputGroup',
      props: {},
      slots: ['after'],
      parts: [{ exportName: 'Input', props: { type: 'search' } }, keyChord],
      contentNote:
        'Put a labeled, named search Input in the default slot and your actual shortcut hint in after. Register the shortcut separately in your app if needed.',
    };
  if (id === 'accordion-independent' || id === 'accordion-exclusive')
    return {
      exportName: 'Accordion',
      props: {},
      contentNote:
        id === 'accordion-independent'
          ? 'Set a title and supply the content of each disclosure in its default slot. Omit name to let multiple disclosures open; set open on any that should start open.'
          : 'Set a title and supply content for each item. Share one page-unique group name across the active disclosures; set open on no more than one. An unavailable row uses disabled with a visible disabledLabel. On older browsers the items still open independently.',
    };
  const timeline = referenceTimeline(id);
  if (timeline) return timeline;
  return undefined;
}

/** @param {string} id */
export function referenceProgressTreatment(id) {
  const cases = /** @type {const} */ ({
    'nine-progress-demo': { variant: 'measured', props: {} },
    'nine-progress-with-value-demo': { variant: 'visible-value', props: { showValue: true } },
    'uiable-progress-animated-primary': { variant: 'animated', props: { tone: 'primary', animated: true } },
    'uiable-progress-controlled': { variant: 'controlled', props: { showValue: true } },
    'uiable-progress-gradient': { variant: 'gradient', props: { tone: 'primary', fill: 'gradient', showValue: true } },
    'uiable-progress-striped-primary': {
      variant: 'striped',
      props: { tone: 'primary', fill: 'striped', showValue: true },
    },
    'uiable-progress-with-steps': { variant: 'steps', props: {} },
  });
  if (!Object.hasOwn(cases, id)) return undefined;
  const recipe = cases[/** @type {keyof typeof cases} */ (id)];
  return {
    exportName: /** @type {const} */ ('Progress'),
    ...recipe,
    ...(recipe.variant === 'controlled' ? { parts: [{ exportName: 'Slider', props: {} }] } : {}),
    contentNote:
      'Provide a label and real measured value and max. Omit value while completion is unknown. When the host learns the actual value, update the native progress value property.' +
      (recipe.variant === 'steps'
        ? ' Supply ordered labels through steps, with value equal to the number of completed steps. The next step is current.'
        : recipe.variant === 'controlled'
          ? ' Connect an independently labeled Slider only if people can set this value. Use the same limits and write its actual value to Progress on input.'
          : recipe.variant === 'animated'
            ? ' Animation follows changes in real measurements and respects reduced motion.'
            : ''),
  };
}

const measuredProgress = /** @type {const} */ ({
  'uiable-progress-with-value': {
    exportName: 'Progress',
    props: {},
    contentNote:
      'Pass the actual measured value, max, and accessible label. Derive the adjacent visible percentage from those same values.',
  },
  'uiable-progress-label': {
    exportName: 'Progress',
    props: {},
    contentNote:
      'Place the actual operation name and computed percentage above the native progress bar; pass the same name, value, and max to Progress.',
  },
  'uiable-progress-height': {
    exportName: 'Progress',
    props: {},
    contentNote: 'Use size sm, md, or lg with each operation’s actual measured value, max, and label.',
  },
  'uiable-progress-circular': {
    exportName: 'ProgressCircle',
    props: { size: 'sm' },
    contentNote: 'Supply the operation’s actual value, max, and label. The ring shows the computed percentage.',
  },
  'uiable-progress-circular-with-label': {
    exportName: 'ProgressCircle',
    props: { size: 'md' },
    contentNote:
      'Supply the measured value, max, and label. Show real units and totals as neighboring text in a wrapping row.',
  },
  'uiable-progress-multiple': {
    exportName: 'MultiProgress',
    props: {},
    contentNote:
      'Supply the group label and actual task array with labels, values and maxima. Omit a task’s value while progress is unknown.',
  },
});
const sizedGlyphs = /** @type {const} */ ({
  'uiable-spinner-custom': { variant: 'half', size: 'md' },
  'uiable-spinner-size-custom': { variant: 'cross', size: 'lg' },
});

/** @param {string} id */
export function referenceMeasuredState(id) {
  if (Object.hasOwn(measuredProgress, id)) return measuredProgress[/** @type {keyof typeof measuredProgress} */ (id)];
  if (Object.hasOwn(sizedGlyphs, id))
    return {
      exportName: /** @type {const} */ ('Spinner'),
      props: sizedGlyphs[/** @type {keyof typeof sizedGlyphs} */ (id)],
      contentNote: id.endsWith('size-custom')
        ? 'Use a large cross or a medium square glyph and label the actual operation.'
        : 'Use the half glyph with the operation’s actual label.',
    };
  if (id === 'uiable-spinner-button')
    return {
      exportName: /** @type {const} */ ('Button'),
      props: { size: 'sm', disabled: true, 'aria-busy': true },
      parts: [{ exportName: 'Spinner', props: { size: 'sm', 'aria-hidden': true } }],
      contentNote:
        'Keep this state only while the real operation is pending. Put a decorative Spinner before or after visible action text; restore normal button behavior when the operation ends.',
    };
  if (id === 'uiable-spinner-input-group')
    return {
      exportName: /** @type {const} */ ('InputGroup'),
      props: {},
      slots: ['after'],
      parts: [
        { exportName: 'Input', props: { disabled: true } },
        { exportName: 'Spinner', props: { size: 'sm', variant: 'dots' } },
      ],
      contentNote:
        'While preparing the field, render the named, labeled Input in the default slot and Spinner with the actual loading label in after. Enable the field when ready.',
    };
  return undefined;
}

const contentCases = /** @type {const} */ ({
  'nine-table-demo': {
    exportName: 'Table',
    props: { compact: true },
    contentNote:
      'Provide a caption, scoped column and row headers, and actual rows. Apply text-right tabular-nums to the numeric column.',
  },
  'nine-collapsible-demo': {
    exportName: 'Accordion',
    props: {},
    contentNote:
      'Pass the expansion title and actual content in the default slot. The native disclosure remains available without JavaScript.',
  },
  'nine-preview-card-demo': {
    exportName: 'PreviewCard',
    props: {},
    contentNote:
      'Pass a meaningful trigger label and your preview content; any links inside should use real destinations.',
  },
  'nine-date-picker-demo': {
    exportName: 'DatePicker',
    props: {},
    contentNote:
      'Pass a unique field name, label, and actual ISO date value and bounds where needed. An ordinary date input remains available without JavaScript.',
  },
});
const labelCases = /** @type {const} */ ({
  'nine-label-demo': { control: 'Checkbox', note: 'Pair for with the checkbox id; pass the checkbox name and value.' },
  'uiable-label-basic': {
    control: 'Checkbox',
    note: 'Pair for with the checkbox id in an inline row; pass the checkbox name and value.',
  },
  'uiable-label-card': {
    control: 'Checkbox',
    note: 'Pair for with the checkbox id; link the checkbox to the real explanatory text with aria-describedby and optionally include a Badge in the label row.',
  },
  'uiable-label-disabled': {
    control: 'Input',
    props: { class: 'text-terminal-muted' },
    note: 'Use one label per disabled input. Put disabled on the control, not the label.',
  },
  'uiable-label-required': {
    control: 'Input',
    props: { required: true },
    note: 'Mark the specific input required as well as the label. Pair for with the input id and provide the actual input name and type.',
  },
});

/** @param {string} id */
export function referenceNativeContent(id) {
  if (id === 'nine-number-field-demo')
    return {
      exportName: 'NumberInput',
      props: { controls: /** @type {const} */ ('split'), scrub: true },
      contentNote:
        'Supply a visible label, name, current value and valid step and bounds. The optional drag grip and increment/decrement buttons update the same native number input; typing and arrow keys remain available. The host form owns validation and submission.',
    };
  if (Object.hasOwn(contentCases, id)) return contentCases[/** @type {keyof typeof contentCases} */ (id)];
  if (Object.hasOwn(labelCases, id)) {
    const row = labelCases[/** @type {keyof typeof labelCases} */ (id)];
    const controlProps = id.endsWith('required')
      ? { type: 'email', required: true }
      : id.endsWith('disabled')
        ? { disabled: true }
        : {};
    return {
      exportName: /** @type {const} */ ('Label'),
      props: 'props' in row ? row.props : {},
      parts: [
        { exportName: row.control, props: controlProps },
        ...(id.endsWith('-card') ? [{ exportName: 'Badge', props: { tone: 'accent' } }] : []),
      ],
      contentNote: row.note,
    };
  }
  if (id === 'nine-card-with-image-demo')
    return {
      exportName: 'Card',
      props: {},
      parts: [
        {
          exportName: 'AspectRatio',
          props: { ratio: 16 / 9, class: 'tui-frame bg-terminal-bg' },
        },
        { exportName: 'Button', props: { size: 'sm', variant: 'outline' } },
      ],
      contentNote:
        'Supply your title, an accessible 16:9 image or illustration, actual description, and an action with a real destination.',
    };
  return undefined;
}

const pressedButtonCases = /** @type {const} */ ({
  'nine-toggle-demo': { variant: 'quiet', size: 'md' },
  'nine-toggle-disabled-demo': { variant: 'quiet', size: 'md', disabled: true },
  'nine-toggle-outline-demo': { variant: 'outline', size: 'md' },
  'nine-toggle-sizes-demo': { variant: 'quiet' },
  'uiable-toggle-disabled': { variant: 'quiet', size: 'sm', disabled: true },
  'uiable-toggle-icon': { variant: 'quiet', size: 'sm' },
  'uiable-toggle-outline': { variant: 'outline', size: 'sm' },
  'uiable-toggle-sizes': { variant: 'quiet' },
  'uiable-toggle-text': { variant: 'quiet', size: 'sm' },
});

/** @param {string} id */
export function referencePressedButton(id) {
  if (id === 'nine-toggle-custom-control-demo')
    return {
      exportName: 'Button',
      variant: 'controlled-pin',
      props: {
        variant: /** @type {const} */ ('outline'),
        size: /** @type {const} */ ('sm'),
        iconOnly: true,
        pressedStyle: /** @type {const} */ ('accent'),
      },
      contentNote:
        'Keep the pin state in the host. Give the icon Button a stable name and reflect actual placement or membership with aria-pressed, showing distinct decorative pin and unpin glyphs. Keyboard and pointer activate the same host action.',
    };
  if (id === 'uiable-toggle-animated')
    return {
      exportName: 'Button',
      variant: 'animated-reactions',
      props: {
        variant: /** @type {const} */ ('outline'),
        size: /** @type {const} */ ('sm'),
        pressedStyle: /** @type {const} */ ('signal'),
      },
      contentNote:
        'Bind the Like and Upvote Buttons to independent caller reaction states and real counts. A square rail marks selection and animates once; the static mark remains with reduced motion. Give each Button a stable accessible name; keep the changing total separately available.',
    };
  if (!Object.hasOwn(pressedButtonCases, id)) return undefined;
  return {
    exportName: 'Button',
    props: {
      ...pressedButtonCases[/** @type {keyof typeof pressedButtonCases} */ (id)],
      pressedStyle: /** @type {const} */ ('accent'),
    },
    contentNote:
      'Use a stable accessible name and set aria-pressed from the real host state. The app handles activation. ' +
      (id.endsWith('icon') || id.startsWith('nine-')
        ? 'Label any icon-only button and hide decorative glyphs from assistive technology. '
        : '') +
      (id.includes('sizes')
        ? 'Use appropriate sizes sm, md or lg.'
        : id === 'uiable-toggle-disabled'
          ? 'The matching disabled companion may use variant outline.'
          : ''),
  };
}

const typographyNotes = /** @type {const} */ ({
  'uiable-typography-blockquote':
    'Use blockquote with class border-s-2 border-terminal-line ps-3. Render the actual quote in a paragraph and a cite with tui-type-meta for the source title.',
  'uiable-typography-inline-code':
    'Put the actual command or identifier in code with class tui-frame px-1, within a paragraph.',
  'uiable-typography-italic': 'Use em inside the paragraph for genuine emphasis.',
  'uiable-typography-large': 'Use a paragraph with class text-base font-bold and caller-owned content.',
  'uiable-typography-lead': 'Use a paragraph with class text-base text-terminal-muted for actual introductory text.',
  'uiable-typography-link':
    'Use a native anchor in a paragraph with class underline text-terminal-accent and a real href. Give the anchor descriptive text.',
  'uiable-typography-list': 'Use an ordered list with class list-decimal ps-5 and actual list items.',
  'uiable-typography-muted': 'Use a paragraph with class tui-type-meta text-terminal-muted for supporting information.',
  'uiable-typography-p': 'Use a paragraph for readable caller-provided text.',
  'uiable-typography-small':
    'Use a tui-flow wrapper with an adjacent tui-type-meta label and a paragraph containing the actual value.',
});

/** @param {string} id */
export function referenceTypography(id) {
  if (id === 'uiable-typography-typewriter')
    return {
      exportName: /** @type {const} */ ('Typewriter'),
      variant: 'heading-typewriter',
      props: { duration: 1450, caret: true },
      parts: [{ exportName: 'Heading', props: { level: 3 } }],
      contentNote:
        'Place Typewriter with the caller’s full text inside an appropriately leveled Heading. Play once with active or dispatch tui-play from a host-controlled replay Button. The complete text is always semantically available and visible without JavaScript, with reduced motion or in forced colors. The square caret is decorative and does not blink.',
    };
  if (id === 'uiable-typography-table')
    return {
      exportName: /** @type {const} */ ('Table'),
      props: { compact: true },
      contentNote:
        'Provide a caption, scoped column and row headers, and actual data rows. Use this compact table as part of readable content.',
    };
  if (!Object.hasOwn(typographyNotes, id)) return undefined;
  return {
    exportName: /** @type {const} */ ('TypographyBlock'),
    props: { variant: /** @type {const} */ ('plain') },
    contentNote: typographyNotes[/** @type {keyof typeof typographyNotes} */ (id)],
  };
}

const noticeCases = /** @type {const} */ ({
  'uiable-alert-basic': [
    { signalTone: 'success', tone: 'success', treatment: 'light', announcement: 'off' },
    false,
    false,
    'Use visible headline and actual success context.',
  ],
  'uiable-alert-colors': [
    { signalTone: 'warning', tone: 'warning', treatment: 'light', announcement: 'off' },
    true,
    false,
    'Supply real visible warning copy and a decorative icon.',
  ],
  'uiable-alert-destructive': [
    { signalTone: 'danger', tone: 'danger', treatment: 'light', announcement: 'off' },
    true,
    false,
    'Supply actual failure text and recovery instructions, not only a colored border. Use assertive announcement only for a newly added urgent notice.',
  ],
  'uiable-alert-action': [
    { signalTone: 'primary', treatment: 'light', announcement: 'off' },
    false,
    true,
    'Use an outline size sm Button in action, aria-pressed from actual host state and a handler that changes the alert treatment and signal tone. Keep the name stable.',
  ],
  'alert-with-action': [
    { class: 'tui-inline-flow items-center justify-between' },
    false,
    true,
    'Put an outline size sm Button in action. The host performs the actual retry and reports its result; the component does not claim a retry happened.',
  ],
});

/** @param {string} id */
export function referenceDialog(id) {
  if (id === 'dialog-details')
    return {
      exportName: 'Dialog',
      variant: 'reader',
      props: { initialFocus: /** @type {const} */ ('heading') },
      parts: [{ exportName: 'Button', props: { type: 'submit', variant: 'secondary' } }],
      contentNote:
        'Use a titled native modal with a labeled, keyboard-scrollable content region and an explicit Done button using a native method=dialog form. Start at the heading so a long document is not skipped and preserve a separate ordinary destination for older no-script browsers where needed.',
    };
  if (id === 'dialog-nested')
    return {
      exportName: 'Dialog',
      variant: 'nested-profile',
      props: {},
      parts: [
        { exportName: 'Avatar', props: {} },
        { exportName: 'Button', props: { type: 'submit' } },
        { exportName: 'Input', props: { required: true } },
      ],
      contentNote:
        'Compose a titled child modal inside the parent’s body with unique IDs and a separate open button. Give the editor an actual named input. For persisted data submit to a caller-owned POST form. Cancel bypasses unsatisfied fields and closes only the child; Escape never commits. Closing returns focus to the actual opener at each level.',
    };
  if (id === 'alert-dialog-destructive')
    return {
      exportName: 'Dialog',
      variant: 'destructive-confirmation',
      props: { variant: /** @type {const} */ ('alert') },
      slots: ['action'],
      parts: [{ exportName: 'Button', props: { type: 'submit', variant: 'danger' } }],
      contentNote:
        'Name the actual item and state the effect. Start focus on the safe Cancel button; a backdrop click cannot confirm or dismiss. Put the explicit caller-owned POST in the action slot. Closing the dialog or pressing Escape must never send the destructive form.',
    };
}

/** @param {string} id */
export function referenceNotice(id) {
  const dismiss = /^uiable-alert-dismissible-(danger|dark|info|primary|secondary|success|warning)$/.exec(id);
  if (dismiss)
    return {
      exportName: 'Alert',
      props: {
        treatment: /** @type {const} */ ('light'),
        signalTone: signal(dismiss[1]),
        announcement: /** @type {const} */ ('off'),
      },
      slots: ['icon'],
      contentNote:
        'Supply real notice copy and a descriptive dismissLabel. Give dismissFocusId the ID of a visible focus destination outside the notice, or manage focus in the tui-alert-dismiss event. An optional restore action belongs to the host.',
    };
  if (!Object.hasOwn(noticeCases, id)) return undefined;
  const [props, icon, action, contentNote] = noticeCases[/** @type {keyof typeof noticeCases} */ (id)];
  return {
    exportName: 'Alert',
    props,
    slots: [...(icon ? ['icon'] : []), ...(action ? ['action'] : [])],
    contentNote,
    ...(action ? { parts: [{ exportName: 'Button', props: { size: 'sm', variant: 'outline' } }] } : {}),
  };
}

const entityFrame = 'tui-frame';
const itemRow = 'tui-flow tui-cell-inset wrap-anywhere';
const itemGrid = 'grid-cols-[repeat(auto-fit,minmax(min(100%,14ch),1fr))]';
const itemDensities = Object.freeze(['', 'py-(--tui-space-1)', 'py-0']);

const itemCompositions = /** @type {const} */ ({
  'uiable-item-avatar': [
    entityFrame,
    ['Avatar', 'Button'],
    'Use a tui-inline-flow items-center heading with decorative Avatar next to the visible name, a real detail and an optional outline size sm Button link.',
  ],
  'uiable-item-background': [
    'bg-terminal-raised',
    [],
    'Use raised surfaces behind the caller’s labeled entries and details.',
  ],
  'uiable-item-checkbox': [
    '',
    ['Checkbox'],
    'Use a named Checkbox with actual values per row, associate details with aria-describedby, and derive any selected-count status from checked inputs.',
  ],
  'uiable-item-dropdown': [
    '',
    ['Select'],
    'Use the actual labeled, named Select with caller-owned options and current selection in each row.',
  ],
  'uiable-item-group': ['', [], 'Render each grouped entry once, with a strong title and its actual descriptive text.'],
  'uiable-item-header': [
    '',
    [],
    'Place the contextual tui-type-label heading before the list and render real titles and descriptions inside.',
  ],
  'uiable-item-icon': [
    entityFrame,
    ['Button'],
    'Place a decorative aria-hidden icon before visible title text and a size sm outline Button with the actual review destination.',
  ],
  'uiable-item-image': [
    entityFrame,
    ['AspectRatio'],
    'Use responsive list columns, 16:9 AspectRatio with tui-frame bg-terminal-bg, caller-owned images, visible titles and actual details. Name an informative image or mark a redundant one decorative.',
  ],
  'uiable-item-link': [
    entityFrame,
    [],
    'Render an underlined native link with its real destination and visibly distinct detail.',
  ],
  'uiable-item-separator': ['', ['Separator'], 'Place the horizontal Separator after every row except the last.'],
  'uiable-item-size': [
    '',
    [],
    'Use standard inset, then py-(--tui-space-1) for compact and py-0 for metadata-only density.',
  ],
  'uiable-item-switch': [
    '',
    ['Switch'],
    'Render a labeled named Switch per setting, with actual checked state and details linked via aria-describedby.',
  ],
  'uiable-item-variant': [
    entityFrame,
    [],
    'Place the visible labels and descriptions for each caller-owned option in individually framed rows.',
  ],
  'uiable-muted-item-group': [
    'bg-terminal-panel',
    ['Button'],
    'Use muted panel backgrounds and an optional size sm quiet Button link with an actual review URL.',
  ],
  'uiable-outline-item-group': [entityFrame, [], 'Use individually outlined list rows with caller titles and details.'],
});

/** @param {string} id */
export function referenceItem(id) {
  if (!Object.hasOwn(itemCompositions, id)) return undefined;
  const [rowTone, parts, note] = itemCompositions[/** @type {keyof typeof itemCompositions} */ (id)];
  const isImage = id === 'uiable-item-image';
  const className = 'tui-flow' + (isImage ? ' ' + itemGrid : '');
  return {
    exportName: 'ActionList',
    props: { appearance: /** @type {const} */ ('plain'), class: className, role: /** @type {const} */ ('list') },
    parts: parts.map((part) => ({ exportName: part, props: {} })),
    rowClass: [itemRow, rowTone].filter(Boolean).join(' '),
    densityClasses: id === 'uiable-item-size' ? itemDensities : undefined,
    contentNote:
      'Supply an aria-label and render real list items with class ' +
      [itemRow, rowTone].filter(Boolean).join(' ') +
      '. Put supporting copy in tui-type-meta. ' +
      note,
  };
}

/** @param {string} id */
export function referenceLoadingEmpty(id) {
  if (id !== 'uiable-spinner-empty') return undefined;
  return {
    exportName: /** @type {const} */ ('EmptyState'),
    variant: 'cancellable-loading',
    props: { appearance: /** @type {const} */ ('outline') },
    slots: ['media', 'actions'],
    parts: [
      { exportName: 'Spinner', props: { variant: 'square', 'aria-hidden': true } },
      { exportName: 'Button', props: { type: 'button', variant: 'outline' } },
    ],
    contentNote:
      'Use a decorative Spinner in media only while real caller work is active. Expose a clear text state, and make the Cancel Button abort or withdraw the actual request. Keep results and failures in a separate status region. Do not claim that client cancellation rolls back a server mutation.',
  };
}

const phoneSampleError = 'Enter a complete number that fits the selected region format.';
const phoneRecipes = /** @type {const} */ ({
  'nine-phone-input-form-demo': [
    'form',
    { required: true, format: 'national', formatError: phoneSampleError },
    'Use a named PhoneInput and dialing select in the host’s native POST form with a visible submit Button. Require a callback number; validate and normalize both fields on the server. The documentation checks FormData locally without transmitting a number.',
  ],
  'nine-phone-input-formatting-value-demo': [
    'readouts',
    { showFormats: true },
    'Show the live national, international and calling code readouts with showFormats. Use formatLabels for localized captions. The native field is not rewritten by the readouts.',
  ],
  'nine-phone-input-initial-value-format-demo': [
    'initial',
    { initialValueFormat: 'national' },
    'Supply an actual caller-owned initial value. Render that value in national format on the server, without forcing formatting on subsequent edits.',
  ],
  'nine-phone-input-international-demo': [
    'international',
    { format: 'international' },
    'Use international format and an appropriate initial region. Paste or enter a complete number and commit it on blur or submission; native editing is otherwise unchanged.',
  ],
  'nine-phone-input-national-demo': [
    'national',
    { format: 'national' },
    'Use national format with the caller’s regional groups and optional trunk prefix. The selected country dialing code remains a separately named native value.',
  ],
  'nine-phone-input-with-validation-demo': [
    'validation',
    { formatError: phoneSampleError },
    'Provide a localized formatError and caller-owned region rules. An incomplete or incompatible entry receives inline feedback once the user leaves the field or submits. This checks only format, not service or ownership.',
  ],
});
/** @param {string} id */
export function referencePhonePresentation(id) {
  if (!Object.hasOwn(phoneRecipes, id)) return undefined;
  const [variant, props, contentNote] = phoneRecipes[/** @type {keyof typeof phoneRecipes} */ (id)];
  return {
    exportName: /** @type {const} */ ('PhoneInput'),
    variant,
    props,
    contentNote:
      contentNote +
      ' Supply callingCode options with the grouping metadata you support; unsupported regions and the server remain caller responsibilities.',
    ...(variant === 'form' ? { parts: [{ exportName: 'Button', props: { type: 'submit' } }] } : {}),
  };
}

const nativeFieldsAndLoading = /** @type {const} */ ({
  'nine-phone-input-demo': [
    'PhoneInput',
    'phone-input',
    {},
    'Provide a named telephone field and caller-owned callingCode label, name and options. Each value submits natively.',
  ],
  'nine-phone-input-default-country-demo': [
    'PhoneInput',
    'phone-input',
    {},
    'Pass the actual initial region as callingCode.value, using one of your callingCode.options.',
  ],
  'nine-phone-input-internationalization-demo': [
    'PhoneInput',
    'phone-input',
    {},
    'Localize the visible label, callingCode label/choices and hint in the caller. Codes and submitted data are unchanged.',
  ],
  'uiable-input-select': [
    'PhoneInput',
    'phone-input',
    {},
    'Use the named tel field and the adjacent callingCode options. Choose distinct form names for the number and dialing prefix.',
  ],
  'uiable-slider-disabled': [
    'Slider',
    'slider',
    { disabled: true },
    'Supply a visible label and last known value. Disabled fields are not submitted.',
  ],
  'uiable-slider-multiple': [
    'Slider',
    'slider',
    {},
    'Render repeated Sliders with individual labels, names, bounds, steps and caller values.',
  ],
  'uiable-slider-vertical': [
    'Slider',
    'slider',
    { orientation: 'vertical' },
    'Supply the actual bounds, value, unit and label. The native control increments upward.',
  ],
  'uiable-slider-color-options': [
    'Slider',
    'slider',
    {},
    'Use tone success, warning or danger to tint the native range. Keep visible labels and actual numeric values; color is not the only cue.',
  ],
  'uiable-spinner-badge': [
    'Spinner',
    'spinner',
    { size: 'sm', 'aria-hidden': true },
    'Place the Spinner before caller-owned pending text in a Badge with class gap-1. Render only while the actual work is pending.',
  ],
  'uiable-spinner-size': [
    'Spinner',
    'spinner',
    {},
    'Render the caller’s real loading labels with size sm circle, md square or lg circle; the geometry is decorative.',
  ],
  'uiable-spinner-size-small': [
    'Spinner',
    'spinner',
    { size: 'sm' },
    'Give the small spinner a descriptive label tied to actual pending work.',
  ],
});

/** @param {string} id */
export function referenceNativeFieldOrLoading(id) {
  if (!Object.hasOwn(nativeFieldsAndLoading, id)) return undefined;
  const [exportName, , props, contentNote] =
    nativeFieldsAndLoading[/** @type {keyof typeof nativeFieldsAndLoading} */ (id)];
  return {
    exportName,
    props,
    contentNote,
    ...(id === 'uiable-spinner-badge' ? { parts: [{ exportName: 'Badge', props: { class: 'gap-1' } }] } : {}),
  };
}

const otpCases = /** @type {const} */ ({
  'nine-input-otp-demo': [{ mirror: 'split' }, 'Use a six-digit code with two visual groups.'],
  'uiable-input-otp-animated': [
    { mirror: 'joined', entryFeedback: true },
    'Use an actual named one-time-code field with entryFeedback to mark filled cells and show how many characters remain. Keep the native field and host verification; Code entered does not imply authentication. The short cell transition is decorative and suppressed in reduced motion and forced colors.',
  ],
  'uiable-input-otp-alphanumeric': [
    { mirror: 'split', inputmode: 'text', pattern: '[A-Za-z0-9]{6}' },
    'Use the application’s six-character letters-and-digits policy and visible format instructions.',
  ],
  'uiable-input-otp-controlled': [
    { mirror: 'joined' },
    'Supply current value without overriding native editing. When updating the input property in client code, dispatch input so the mirror follows.',
  ],
  'uiable-input-otp-disabled': [
    { mirror: 'split', disabled: true },
    'Set disabled on the native input and provide an explanation when useful. Disabled controls do not submit.',
  ],
  'uiable-input-otp-filled': [
    { mirror: 'joined' },
    'Supply a caller-owned initial value where appropriate; do not embed live or reusable credentials in generated pages.',
  ],
  'uiable-input-otp-form': [
    { mirror: 'split', required: true },
    'Use an actual POST verification form with a submit button and optional type=reset Button. The server performs verification; native constraints only check format.',
  ],
  'uiable-input-otp-four-digits': [{ mirror: 'joined', length: 4 }, 'Use when the actual code policy is four digits.'],
  'uiable-input-otp-invalid': [
    { mirror: 'split', 'aria-invalid': true },
    'Associate actual error text via aria-describedby and clear the invalid state when resolved.',
  ],
  'uiable-input-otp-outlined': [{ mirror: 'outlined' }, 'Use the outlined presentation with one editable field.'],
  'uiable-input-otp-pattern': [
    { mirror: 'joined', pattern: '[0-9]{6}' },
    'Use the explicit native constraint for a six-digit identifier and describe the required format.',
  ],
  'uiable-input-otp-separator': [
    { mirror: 'split' },
    'Use two visual groups without splitting the field, label, or submitted code.',
  ],
});

/** @param {string} id */
export function referenceOtp(id) {
  if (!Object.hasOwn(otpCases, id)) return undefined;
  const [props, note] = otpCases[/** @type {keyof typeof otpCases} */ (id)];
  return {
    exportName: 'OTPInput',
    props,
    slots: ['hint'],
    contentNote: 'Provide label, name and actual format instructions in hint linked via aria-describedby. ' + note,
    ...(id === 'uiable-input-otp-form' ? { parts: [{ exportName: 'Button', props: { size: 'sm' } }] } : {}),
  };
}

const overviewChoices = /** @type {const} */ ({
  'nine-tabs-demo': [
    'Tabs',
    'tabs',
    { appearance: 'boxed' },
    'Supply caller-owned tab IDs, labels and corresponding named panel slots.',
  ],
  'nine-tabs-disabled-demo': [
    'Tabs',
    'tabs',
    { appearance: 'boxed' },
    'Supply actual tab IDs and labels. Set disabled on an unavailable tab and provide the reason outside the tablist where useful.',
  ],
  'nine-tabs-underline-demo': [
    'Tabs',
    'tabs',
    { appearance: 'underline' },
    'Supply caller-owned tabs and slots; the selected tab keeps a visible underline.',
  ],
  'nine-select-demo': [
    'Select',
    'select',
    {},
    'Provide a visible label, name, actual option values and a disabled blank prompt.',
  ],
  'nine-select-with-groups-demo': [
    'Select',
    'select',
    {},
    'Provide a visible label, name, disabled blank prompt and actual options in named optgroup elements.',
  ],
  'nine-select-multiple-demo': [
    'MultiSelect',
    'multi-select',
    {},
    'Supply label, name, actual options and the initial values array. Native FormData.getAll reads the chosen values.',
  ],
  'nine-slider-demo': [
    'Slider',
    'slider',
    { showValue: false, unit: '%' },
    'Supply label, name and actual min, max, step and current value.',
  ],
  'nine-slider-disabled-demo': [
    'Slider',
    'slider',
    { disabled: true, showValue: false, unit: '%' },
    'Supply label and last known value for the unavailable slider; disabled controls do not submit values.',
  ],
  'nine-slider-with-value-demo': [
    'Slider',
    'slider',
    { showValue: true, unit: '%' },
    'Supply label, name, current value, bounds and your unit. The readout follows native changes and reset.',
  ],
});

/** @param {string} id */
export function referenceOverviewChoice(id) {
  if (!Object.hasOwn(overviewChoices, id)) return undefined;
  const [exportName, , props, contentNote] = overviewChoices[/** @type {keyof typeof overviewChoices} */ (id)];
  return { exportName, props, contentNote };
}

const groupedActionCases = /** @type {const} */ ({
  'uiable-button-group-dropdown': [
    { popupAlign: 'group-start' },
    ['Button', 'Menu'],
    'Put a real Follow submitter and a separately named chevron Menu in the group. Supply stable command values and associate submit items with the real host POST form, including its thread identifier. Link navigational options to actual destinations and place destructive actions behind a host confirmation.',
  ],
  'uiable-button-group-popover': [
    { popupAlign: 'group-start' },
    ['Button', 'Popover', 'Textarea', 'Label'],
    'Place a real task destination and a separately named chevron Popover next to it. Render a named form in the disclosure with a visible label and a required named task field. Submit only on an explicit POST to the host; closing the disclosure does not save.',
  ],
  'uiable-button-group-input': [
    { class: 'grid w-full max-w-[24ch] grid-cols-[minmax(0,1fr)_auto]' },
    ['Label', 'Input', 'Button'],
    'Use a search form with a real GET action, a Label linked to a required named search Input of size sm with class min-w-0, and a size sm outline submit Button with a meaningful name.',
  ],
  'uiable-button-group-select': [
    { class: 'max-w-full min-w-0' },
    ['Label', 'Select', 'Input', 'Button'],
    'Use a named currency Select before a named number Input of size sm and class min-w-0 with the appropriate minimum and step, followed by a size sm submit Button. Provide an actual form destination, with POST for mutations.',
  ],
  'uiable-button-group-size': [
    { class: 'w-fit max-w-full' },
    ['Button'],
    'Render the same adjacent destination links using Button in one size (sm, md or lg) per group. Name any icon-only destination.',
  ],
  'uiable-button-group-icon': [
    { class: 'w-fit max-w-full' },
    ['Button'],
    'Group native icon-only Buttons of equal size. Supply a distinct accessible name for each action and hide its glyph from assistive technology. For linked views, use real URLs and aria-current on the active view; for toggles, the caller owns aria-pressed and the corresponding state.',
  ],
  'uiable-button-group-orientation': [
    { orientation: 'vertical', class: 'w-fit max-w-full' },
    ['Button'],
    'Stack the same related native actions using orientation="vertical". Keep a descriptive group name and visible or accessible names for each button. Use real destinations or bind actions to caller state.',
  ],
  'uiable-button-group-split': [
    { class: 'w-fit max-w-full' },
    ['Button', 'Menu'],
    'Place the main native Button first and the native Menu disclosure next to it. Give the primary control a real destination or submit action. Give the disclosure its own name, and supply real links for the alternative destinations. Keep both controls in normal tab order.',
  ],
  'uiable-button-group-toolbar': [
    { class: 'w-fit max-w-full flex-wrap' },
    ['Select'],
    'Use a named font-family Select followed by three <label data-group-toggle> controls with native checkboxes and decorative Bold, Italic, and Underline glyphs. Give each checkbox its own accessible label and field name, with defaults from the actual document settings. Submit these controls through the real host form, treating omitted checkboxes as off. Update the styled target from the same state; normal Tab and native select/checkbox keys work without JavaScript.',
  ],
  'uiable-button-group-social': [
    { class: 'w-fit max-w-full' },
    ['Button', 'Separator'],
    'Pair a pressed-style submit Button and a genuine comments destination separated by a decorative vertical Separator. Supply the reaction state, count, and record ID from the caller and a POST action that toggles that record. Set aria-pressed from actual state, not a local optimistic counter.',
  ],
});

/** @param {string} id */
export function referenceGroupedAction(id) {
  if (id === 'uiable-button-group-separator')
    return {
      exportName: /** @type {const} */ ('Clipboard'),
      variant: 'paired-clipboard',
      props: { layout: 'paired' },
      contentNote:
        'Supply the actual source text, field label and optional form field name. The paired Copy/Paste controls share a decorative separator. Paste requires an explicit user gesture and writes only to the editable field; keyboard/device clipboard commands are the fallback.',
    };
  if (id === 'uiable-button-group-qty-select') {
    return {
      exportName: /** @type {const} */ ('QuantityInput'),
      props: { presentation: 'connected' },
      contentNote:
        'Provide one named native number field with the current quantity, real limits, and a valid positive step. Place it in a caller-owned form. The connected controls step that field, while typing, native validation and form submission still work without JavaScript.',
    };
  }
  if (id === 'uiable-button-group-input-group' || id === 'uiable-button-group-nested') {
    const alternate = id === 'uiable-button-group-input-group';
    return {
      exportName: /** @type {const} */ ('ButtonGroup'),
      variant: alternate ? 'alternate-composer' : 'nested-composer',
      props: { layout: /** @type {const} */ ('cluster') },
      parts: ['ButtonGroup', 'InputGroup', 'Input', 'Button', 'Popover'].map((part) => ({
        exportName: part,
        props: {},
      })),
      contentNote:
        'Compose an attach disclosure with a named file input in the first nested ButtonGroup. Put a labeled, named full-width text Input in InputGroup inside the second nested group (data-group-fill). Use a real host multipart form to submit attachments.' +
        (alternate
          ? ' Set alternateDraft on InputGroup, place a named audio file field in alternate, and a hidden type=button with data-input-mode in after. Only the active draft mode submits after enhancement; no recording or upload happens on selection.'
          : ' Use after for a non-interactive audio attachment hint. Both named text and attached file remain native fields.'),
    };
  }
  if (!Object.hasOwn(groupedActionCases, id)) return undefined;
  const [props, parts, contentNote] = groupedActionCases[/** @type {keyof typeof groupedActionCases} */ (id)];
  return {
    exportName: /** @type {const} */ ('ButtonGroup'),
    props,
    contentNote,
    parts: parts.map((part) => ({ exportName: part, props: {} })),
  };
}

export const placeholderSurface = 'block border border-terminal-line bg-terminal-raised';
export const placeholderHeights = Object.freeze([
  'h-(--tui-space-2)',
  'h-(--tui-space-4)',
  'h-(--tui-space-3)',
  'h-(--tui-space-5)',
  'h-(--tui-space-4)',
  'h-(--tui-space-6)',
]);

const skeletonCompositions = /** @type {const} */ ({
  'uiable-skeleton-avatar': [
    2,
    'Place a decorative square using size-(--tui-space-8) beside Skeleton with class min-w-28 in a tui-inline-flow items-center row.',
  ],
  'uiable-skeleton-profile': [
    2,
    'Place a decorative h-(--tui-space-12) banner before a tui-inline-flow row with a size-(--tui-space-8) square and a min-w-28 Skeleton.',
  ],
  'uiable-skeleton-card': [3, 'Place a decorative h-(--tui-space-12) banner before the Skeleton.'],
  'uiable-skeleton-chart': [
    1,
    'Below Skeleton, place an aria-hidden flex items-end gap-(--tui-space-2) min-h-(--tui-space-12) bar row. Each bar uses flex-1 and these heights in order: ' +
      placeholderHeights.join(', ') +
      '.',
  ],
  'uiable-skeleton-form': [
    1,
    'Alternate a w-1/2 Skeleton and aria-hidden h-(--tui-density-control) field placeholder for each pending field. Do not render a fake input.',
  ],
  'uiable-skeleton-list': [
    2,
    'Use a native tui-flow list with one tui-inline-flow items-center row per pending record; add an aria-hidden size-(--tui-space-8) square and a min-w-28 Skeleton.',
  ],
  'uiable-skeleton-table': [
    0,
    'Use a compact Table with caller-owned column headers in a thead, a loading caption and repeated tbody rows containing aria-hidden decorative h-(--tui-space-2) blocks.',
  ],
});

/** @param {string} id */
function referenceSkeletonComposition(id) {
  if (!Object.hasOwn(skeletonCompositions, id)) return undefined;
  const [lines, recipe] = skeletonCompositions[/** @type {keyof typeof skeletonCompositions} */ (id)];
  const contentNote =
    'Use a tui-frame tui-cell-inset tui-flow region with aria-busy while loading. ' +
    recipe +
    ' Decorative surfaces use ' +
    placeholderSurface +
    ' and aria-hidden. Supply meaningful loading text and replace placeholders with the actual content when available.';
  return lines
    ? { exportName: 'Skeleton', props: { lines }, contentNote }
    : { exportName: 'Table', props: { compact: true }, contentNote };
}

const badgeCompositions = /** @type {const} */ ({
  'nine-badge-outline-demo': [{ class: 'bg-transparent' }, 'Render a visible short label.'],
  'nine-badge-secondary-demo': [
    { class: 'bg-terminal-panel text-terminal-muted' },
    'Render a visible secondary status label.',
  ],
  'uiable-badge-avatar': [
    { tone: 'neutral', class: 'gap-1' },
    'Render one Badge per person; nest a size sm Avatar marked aria-hidden when the adjacent text already names the person.',
  ],
  'uiable-badge-colors': [
    {},
    'Render the caller’s actual state in words; use tone accent, success, neutral, warning or danger.',
  ],
  'uiable-badge-icon': [
    {},
    'Use success or accent Badge and a decorative aria-hidden glyph next to caller-owned text.',
  ],
  'uiable-badge-link': [
    { tone: 'accent' },
    'Put an underlined anchor with a real destination and descriptive text inside Badge.',
  ],
  'uiable-badge-sizes': [{}, 'Use size xs, sm, md or lg with real labels.'],
  'uiable-badge-spinner': [
    { class: 'gap-1' },
    'Use a size sm aria-hidden Spinner before or after the label only while the host operation is pending. Put the real operation name in visible text.',
  ],
  'uiable-badge-status': [
    {},
    'Use success, warning, danger, neutral or accent according to actual status. Provide a visible text label; the glyph is decorative and aria-hidden.',
  ],
});

/** @param {string} id */
export function referenceBadgeComposition(id) {
  if (id === 'uiable-badge-closable')
    return {
      exportName: 'Badge',
      props: {},
      contentNote:
        'Pass dismiss with a meaningful action label and the native submit name and value for this item. Place the badge in the caller-owned form or pass its form ID. For persisted mutations use POST and have the host render the actual updated state; for local filters handle the native submit event.',
    };
  if (!Object.hasOwn(badgeCompositions, id)) return undefined;
  const [props, contentNote] = badgeCompositions[/** @type {keyof typeof badgeCompositions} */ (id)];
  return {
    exportName: /** @type {const} */ ('Badge'),
    props,
    contentNote,
    ...(id === 'uiable-badge-avatar'
      ? { parts: [{ exportName: 'Avatar', props: { size: 'sm', 'aria-hidden': true } }] }
      : id === 'uiable-badge-spinner'
        ? {
            parts: [{ exportName: 'Spinner', props: { size: 'sm', 'aria-hidden': true } }],
          }
        : {}),
  };
}

const structuredFieldCases = /** @type {const} */ ({
  'uiable-input-badge': [
    'Input',
    ['Label', 'Badge'],
    { type: 'url' },
    'Place the matching Label and an accent Badge in a tui-inline-flow row above a named URL control.',
  ],
  'uiable-input-input-group': [
    'InputGroup',
    ['Label', 'Input'],
    {},
    'Place a matching Label above InputGroup and its fixed scheme in before. Describe the scheme with aria-describedby on the named Input.',
  ],
  'uiable-input-file': [
    'Input',
    ['Label'],
    { type: 'file' },
    'Supply a matching Label, actual control name and accept hint. For an upload use POST with multipart/form-data and validate files on the server.',
  ],
  'uiable-field-checkbox': ['CheckboxGroup', [], {}, 'Supply the actual legend, name, options and selected values.'],
  'uiable-field-fieldset': [
    'Input',
    ['Label'],
    {},
    'Group labeled inputs in a fieldset with tui-flow tui-frame tui-cell-inset. Put a legend with class tui-label first. Supply address autocomplete tokens where applicable.',
  ],
  'uiable-field-group': [
    'Switch',
    [],
    {},
    'Place named Switch controls under separate fieldset legends using tui-flow tui-frame tui-cell-inset. Supply the real values and checked states.',
  ],
  'uiable-field-input': [
    'Input',
    ['Label'],
    {},
    'Use matching Labels and named text and password Inputs in a tui-flow stack. Set appropriate autocomplete tokens and submit sensitive inputs via POST.',
  ],
  'uiable-field-radio': ['Radio', [], {}, 'Supply the actual legend, name, option values and selection.'],
  'uiable-field-select': [
    'Select',
    [],
    {},
    'Supply the actual label, name and option markup, with a blank prompt when no choice is set.',
  ],
  'uiable-field-slider': [
    'Slider',
    [],
    {},
    'Supply your label, name, initial value, min, max, step and unit. The native range control provides the submitted value.',
  ],
  'uiable-field-switch': [
    'Switch',
    [],
    {},
    'Supply the actual label, name, checked state and preference value. Associate persistent help via aria-describedby.',
  ],
  'uiable-field-textarea': [
    'Textarea',
    ['Label'],
    { rows: 3 },
    'Supply a matching Label, name and persistent helper text linked with aria-describedby.',
  ],
});

/** @param {string} id */
function referenceStructuredField(id) {
  if (!Object.hasOwn(structuredFieldCases, id)) return undefined;
  const [exportName, parts, props, contentNote] =
    structuredFieldCases[/** @type {keyof typeof structuredFieldCases} */ (id)];
  return {
    exportName,
    props,
    contentNote,
    parts: parts.map((part) => ({
      exportName: part,
      props: {},
    })),
    ...(id === 'uiable-input-input-group' ? { slots: ['before'] } : {}),
  };
}

/** @param {string} id */
export function referenceTextareaComposition(id) {
  const cases = /** @type {const} */ ({
    'uiable-textarea-button': {
      variant: 'action',
      props: { rows: 3 },
      note: 'Place the named Textarea inside your own form and supply the actual action URL. Pair with a real submit Button; plain Enter remains a newline.',
    },
    'uiable-textarea-character-count': {
      variant: 'count',
      props: { rows: 3, showCount: true },
      note: 'Set maxlength to your actual native limit. Supply a visible label and field name; showCount matches the native limit, updates on edits and reset, and does not speak on every keystroke.',
    },
    'uiable-textarea-feedback': {
      variant: 'feedback',
      props: { rows: 4, showCount: true, required: true },
      note: 'Use a named POST form at your own feedback endpoint, a visible FormField label and real guidance. Supply the maximum, set the native field name, and return server errors or results in your application. Link help and a current error via aria-describedby; set aria-invalid only for a current error.',
    },
  });
  if (!Object.hasOwn(cases, id)) return;
  const { variant, props, note } = cases[/** @type {keyof typeof cases} */ (id)];
  return {
    exportName: 'Textarea',
    variant,
    props,
    contentNote: note,
    parts:
      variant === 'feedback'
        ? [
            { exportName: 'FormField', props: {} },
            { exportName: 'Button', props: { type: 'submit' } },
          ]
        : [
            { exportName: 'Label', props: {} },
            ...(variant === 'action' ? [{ exportName: 'Button', props: { type: 'submit' } }] : []),
          ],
  };
}

/** @param {string} id */
export function referenceFieldComposition(id) {
  if (id === 'uiable-field-choice-card')
    return {
      exportName: 'Radio',
      variant: 'field-choice-card',
      props: { appearance: 'card', indicator: 'end' },
      contentNote:
        'Pass your real group legend, group description, unique form name, option objects with stable values and per-option descriptions, and the initial selection. The complete card is a native radio label.',
    };
  if (id === 'uiable-field-one-time-password-form')
    return {
      exportName: 'OTPInput',
      variant: 'field-otp-form',
      props: { length: 6, mirror: 'split', required: true },
      parts: [{ exportName: 'Button', props: { type: 'submit' } }],
      contentNote:
        'Label the single named code input and link delivery instructions with aria-describedby. POST to the host verification action. Show the actual expiration with time[datetime] and a localized label; verify expiry and the code on the server. If allowed, render Resend in a separate named POST form so it never sends the typed code. Supply any host-required anti-CSRF/challenge fields. Do not use verification codes in previews, logs or URLs.',
    };
  if (id === 'uiable-field-responsive')
    return {
      exportName: 'FormField',
      variant: 'field-responsive',
      props: { appearance: 'responsive', required: true },
      control: {
        exportName: 'Input',
        props: { type: 'text', autocomplete: 'name', required: true },
        describedBySuffix: '-description',
      },
      parts: [{ exportName: 'Button', props: {} }],
      contentNote:
        'Use a Profile fieldset with a visible legend and a named input with matching forId, helper text and any host error linked by ID. Submit with a real POST and use a genuine cancel destination that does not send the form. Wrap the actions independently so they stack or wrap with available space.',
    };
}

const textSuggestions = /** @type {const} */ ({
  'nine-autocomplete-virtualized-demo': [
    'virtualized',
    { mode: 'list', virtualize: true },
    'Pass flat caller-owned options. Filter the complete source while mounting only the visible and overscan rows. Position and total describe the filtered collection; Arrow navigation brings the active result into view while DOM focus stays in the input. The first 24 values remain in the no-script datalist, and free-text values still submit.',
  ],
  'nine-autocomplete-async-demo': [
    'async',
    { mode: 'list', asyncOptions: { minLength: 2, debounce: 250 }, limit: 8 },
    'Listen for the bubbling tui-autocomplete-query event, synchronously pass a Promise to detail.respondWith, and pass detail.signal to the caller request. Resolve to value/description objects; label the field, keep usable ordinary text entry and provide optional native suggestions without scripting. Search status and results remain tied to the current query.',
  ],
  'nine-autocomplete-demo': [
    'basic',
    { mode: 'list' },
    'Pass local options and a real field name. Typed values not in the suggestions remain valid.',
  ],
  'nine-autocomplete-autohighlight-demo': [
    'highlight',
    { mode: 'list', autoHighlight: true },
    'Highlight the first matching suggestion for Enter; leaving the field never silently accepts a suggestion.',
  ],
  'nine-autocomplete-groupped-demo': [
    'groups',
    { mode: 'list' },
    'Pass groups of {label, options}. Empty groups are hidden; only the chosen or typed text is submitted.',
  ],
  'nine-autocomplete-limit-results-demo': [
    'limited',
    { mode: 'list', limit: 8 },
    'Limit the visible options with limit. The hidden-result count is recomputed after filtering, not from the original data length.',
  ],
  'nine-autocomplete-inline-demo': [
    'inline',
    { mode: 'inline' },
    'Offer a selected suffix and the matching options. Enter or the forward arrow accepts the marked completion; Escape or leaving the field keeps the typed text.',
  ],
  'nine-autocomplete-fuzzy-matcher-demo': [
    'fuzzy',
    { mode: 'list', match: 'fuzzy' },
    'Pass objects with value and description. Find case- and accent-insensitive matches, including ordered abbreviations. Literal matches are marked in rows; the submitted value is the title.',
  ],
});

/** @param {string} id */
export function referenceTextAutocomplete(id) {
  if (!Object.hasOwn(textSuggestions, id)) return undefined;
  const [variant, props, contentNote] = textSuggestions[/** @type {keyof typeof textSuggestions} */ (id)];
  return { exportName: 'Autocomplete', variant, props, contentNote };
}

const markerRecipes = /** @type {const} */ ({
  'uiable-marker-bordered': [
    'bordered',
    { appearance: 'border' },
    ['icon'],
    'Supply an actual event label and optional decorative icon. Use multiple rows for distinct recorded events.',
  ],
  'uiable-marker-links': [
    'native-actions',
    {},
    ['icon'],
    'Render as="a" with a real href, or as="button" for a caller action. Use a native named form submit/reset or a host handler, with no simulated success.',
  ],
  'uiable-marker-separator': [
    'separator',
    { appearance: 'separator' },
    [],
    'Use readable date, elapsed-time or event text between the decorative rules. Add an actual heading separately when it should structure navigation.',
  ],
  'uiable-marker-shimmer': [
    'sweep',
    { announce: true, emphasis: 'sweep' },
    [],
    'Use real current status text. The optional once-only sweep is decorative, never obscures text, and is absent with reduced motion or forced colors. Also works with appearance="separator".',
  ],
  'uiable-marker-status': [
    'status',
    { announce: true },
    ['icon'],
    'Provide the real host status and an optional decorative Spinner. Use appearance="separator" when a status also separates activity. Replace the text when the work finishes.',
  ],
  'uiable-marker-variants': [
    'appearances',
    {},
    [],
    'Choose appearance="plain", "separator" or "border" without changing the label’s meaning. The default is an inline event cue.',
  ],
  'uiable-marker-with-icon': [
    'icons',
    {},
    ['icon'],
    'Slot a noninteractive decorative icon. Place it beside the text with layout="inline" or above with layout="stacked". Apply optional separator appearance without hiding the text.',
  ],
});

/** @param {string} id */
export function referenceMarker(id) {
  if (!Object.hasOwn(markerRecipes, id)) return undefined;
  const [variant, props, slots, contentNote] = markerRecipes[/** @type {keyof typeof markerRecipes} */ (id)];
  return {
    exportName: 'Marker',
    variant,
    props,
    slots,
    contentNote,
    ...(variant === 'status'
      ? {
          parts: [
            {
              exportName: 'Spinner',
              props: { variant: 'square', size: 'sm', 'aria-hidden': true },
            },
          ],
        }
      : {}),
  };
}

const carouselRecipes = /** @type {const} */ ({
  'nine-carousel-demo': [
    'bounded',
    { perView: 1 },
    'Supply ordered images with meaningful alt text and optional captions. Previous and next stop at the edges.',
  ],
  'nine-carousel-looped-demo': [
    'looped',
    { perView: 1, loop: true },
    'Use at least three caller-owned images. Previous and next wrap without auto-rotation or duplicate slide markup.',
  ],
  'nine-carousel-multiple-demo': [
    'multiple',
    { perView: 2 },
    'Show two adjacent images and advance one image at a time. Stops with the last full pair.',
  ],
  'nine-carousel-thumbnail-demo': [
    'thumbnails',
    { perView: 1, navigation: 'thumbnails' },
    'Supply images with meaningful alt text and optional thumbnail URLs. Each labeled thumbnail jumps to its image and tracks native scrolling.',
  ],
  'nine-carousel-vertical-demo': [
    'vertical',
    { orientation: 'vertical', loop: true, perView: 1 },
    'Use at least three items in a vertical native scroll track. Labeled up/down controls wrap through the sequence.',
  ],
});

/** @param {string} id */
export function referenceCarousel(id) {
  if (!Object.hasOwn(carouselRecipes, id)) return undefined;
  const [variant, props, contentNote] = carouselRecipes[/** @type {keyof typeof carouselRecipes} */ (id)];
  return { exportName: 'Carousel', variant, props, contentNote };
}

const toastCases = /** @type {const} */ ({
  'nine-toast-demo': ['status', 'stretch', 'line'],
  'nine-toast-action-demo': ['action', 'stretch', 'line'],
  'nine-toast-promise-demo': ['task', 'stretch', 'line'],
  'nine-toast-rich-colors-demo': ['tones', 'stretch', 'tinted'],
  'nine-sonner-demo': ['status', 'end', 'line'],
  'nine-sonner-action-demo': ['action', 'end', 'line'],
  'nine-sonner-promise-demo': ['task', 'end', 'line'],
  'nine-sonner-rich-colors-demo': ['tones', 'end', 'tinted'],
});

/** @param {string} id */
export function referenceToastStack(id) {
  if (!Object.hasOwn(toastCases, id)) return undefined;
  const [variant, alignment, appearance] = toastCases[/** @type {keyof typeof toastCases} */ (id)];
  const contentNotes = {
    status:
      'Dispatch tui-toast with a real status message and optional heading. The stack stays in the document and never takes focus when a notice arrives.',
    action:
      'Dispatch tui-toast with action.label and a caller-provided run callback. Keep the action accessible outside the notice; the host owns the outcome.',
    task: 'Dispatch tui-toast-task with the real caller promise and pending, success and error messages. The notice updates on settlement; dismissing it does not cancel the operation.',
    tones:
      'Use semantic info, success, warning and danger only for the actual state. Supply text that identifies the outcome without relying on color.',
  };
  return {
    exportName: 'ToastStack',
    variant,
    props: { alignment, appearance },
    contentNote: contentNotes[variant],
  };
}

const nestedPane = {
  exportName: 'ResizablePane',
  props: { axis: /** @type {const} */ ('block'), initial: 25, min: 20, max: 75, draggable: true },
};

/** @param {string} id */
export function referenceResizablePane(id) {
  const cases = /** @type {const} */ ({
    'panes-block': ['vertical', { axis: 'block', initial: 25, min: 20, max: 75, draggable: true }],
    'panes-nested': ['nested-split', { axis: 'inline', initial: 50, min: 20, max: 80, draggable: true }],
    'panes-handle': ['marked-handle', { axis: 'inline', initial: 25, min: 20, max: 75, withHandle: true }],
  });
  if (!Object.hasOwn(cases, id)) return undefined;
  const [variant, props] = cases[/** @type {keyof typeof cases} */ (id)];
  return {
    exportName: 'ResizablePane',
    variant,
    props,
    slots: ['primary', 'default'],
    ...(variant === 'nested-split' ? { parts: [nestedPane] } : {}),
    contentNote:
      'Render actual host regions in primary and default. The native labeled range operates the same bounds as dragging. Regions remain readable without scripting.' +
      (variant === 'nested-split'
        ? ' Render a second independent block-axis ResizablePane in the outer default slot. Use unique optional persistKeys and separate labels. The outer inline pane stacks when narrow.'
        : variant === 'marked-handle'
          ? ' withHandle exposes a visible grip and keeps native range access.'
          : ' The compact block layout uses draggable for an unmarked seam.'),
  };
}

/** @typedef {{exportName: string, props: Record<string, string | number | boolean>, describedBySuffix?: string}} ComponentRecipe */
/**
 * @param {string} id
 * @returns {(ComponentRecipe & {control?: ComponentRecipe, parts?: ComponentRecipe[], contentNote?: string, slots?: readonly string[], message?: string}) | undefined}
 */
export function referenceProduction(id) {
  const panes = referenceResizablePane(id);
  if (panes) return panes;
  const toastStack = referenceToastStack(id);
  if (toastStack) return toastStack;
  const carousel = referenceCarousel(id);
  if (carousel) return carousel;
  const marker = referenceMarker(id);
  if (marker) return marker;
  const button = referenceButtonEssential(id) ?? referenceButtonVariant(id);
  if (button) return button;
  const native = referenceNativeButton(id) ?? referenceNativeAlert(id);
  if (native) return native;
  const choice = referenceSwitchTreatment(id) ?? referenceChoiceVariant(id);
  if (choice) return choice;
  const interactiveSlider = referenceInteractiveSlider(id);
  if (interactiveSlider) return interactiveSlider;
  const foundation = referenceToggleGroup(id) ?? referenceFoundationVariant(id);
  if (foundation) return foundation;
  const field = referenceFieldComposition(id) ?? referenceTextareaComposition(id) ?? referenceFormField(id);
  if (field) return field;
  const command = referenceCommandPalette(id);
  if (command) return command;
  const date = referenceDateRangeSelection(id) ?? referenceDateSelection(id) ?? referenceCompactCalendar(id);
  if (date) return date;
  const empty = referenceEmptyState(id);
  if (empty) return empty;
  const comboBox = referenceTextAutocomplete(id) ?? referenceComboBox(id) ?? referenceSearchableMultiSelect(id);
  if (comboBox) return comboBox;
  const nativeForm = referenceNativeFormComposition(id);
  if (nativeForm) return nativeForm;
  const structured = referenceStructuredField(id);
  if (structured) return structured;
  const selection = referenceEnhancedSelect(id) ?? referenceNativeSelection(id);
  if (selection) return selection;
  const checkboxCollection = referenceCheckboxCollection(id);
  if (checkboxCollection) return checkboxCollection;
  const wayfinding =
    referenceApplicationMenus(id) ?? referenceToolbar(id) ?? referenceEmojiGrid(id) ?? referenceWayfinding(id);
  if (wayfinding) return wayfinding;
  const type = referenceTypography(id);
  if (type) return type;
  const pressed = referencePressedButton(id);
  if (pressed) return pressed;
  const content = referenceNativeContent(id);
  if (content) return content;
  const measured = referenceProgressTreatment(id) ?? referenceMeasuredState(id);
  if (measured) return measured;
  const composition = referenceComposition(id);
  if (composition) return composition;
  const chart = referenceChart(id);
  if (chart) return chart;
  const dialog = referenceDialog(id);
  if (dialog) return dialog;
  const notice = referenceNotice(id);
  if (notice) return notice;
  const item = referenceItem(id);
  if (item) return item;
  const nativeFieldOrLoading =
    referencePhonePresentation(id) ?? referenceLoadingEmpty(id) ?? referenceNativeFieldOrLoading(id);
  if (nativeFieldOrLoading) return nativeFieldOrLoading;
  const otp = referenceOtp(id);
  if (otp) return otp;
  const overview = referenceOverviewChoice(id);
  if (overview) return overview;
  if (id === 'nine-drawer-demo')
    return {
      exportName: 'Drawer',
      props: { side: 'bottom' },
      parts: [
        { exportName: 'Rating', props: { presentation: 'star', allowClear: true } },
        { exportName: 'Label', props: {} },
        { exportName: 'Textarea', props: { rows: 3 } },
        { exportName: 'Button', props: { type: 'submit', size: 'sm' } },
      ],
      contentNote:
        'Compose a bottom Drawer with a five-star named Rating and review Textarea in the caller’s POST form. No rating is represented by an empty field value and is explicitly keyboard selectable. Use a separate formmethod=dialog, formnovalidate cancel submitter that never sends the review. Caller validates and persists feedback; background scale is intentionally omitted to keep the native modal and reduced-motion contract.',
    };
  if (id === 'nine-sheet-demo' || id === 'nine-sheet-sides-demo')
    return {
      exportName: 'Drawer',
      props: id === 'nine-sheet-demo' ? { side: 'right' } : {},
      parts: [
        { exportName: 'Label', props: {} },
        { exportName: 'Textarea', props: { rows: 3, required: true } },
        { exportName: 'Button', props: { type: 'submit', size: 'sm' } },
      ],
      contentNote:
        (id === 'nine-sheet-demo'
          ? 'Place the sheet at the right. '
          : 'Use separate titled Drawer instances with side top, right, bottom and left and unique IDs. ') +
        'Give each panel an accessible title and description. Put a visibly labeled named Textarea in a caller-owned POST form. Use a native submitter for sending and a separate formmethod=dialog, formnovalidate button to close without sending or validating.',
    };
  if (id === 'nine-form-demo')
    return {
      exportName: 'FormField',
      props: { appearance: 'flow', required: true },
      parts: [
        { exportName: 'Input', props: { required: true } },
        { exportName: 'Button', props: { type: 'submit' } },
      ],
      contentNote:
        'In a native form use two FormField compositions for displayName and email, each with a unique forId matching the named Input id. Require a display name of at least three characters and a valid email. Link each input to its description and any server error by id, setting aria-invalid only when an error is present. Provide a real POST action and validate on the server; use native constraints without requiring a client form framework.',
    };
  if (id === 'nine-card-demo')
    return {
      exportName: 'Card',
      props: { class: 'max-w-96' },
      slots: ['footer'],
      parts: [
        { exportName: 'Input', props: { type: 'email', size: 'sm', required: true } },
        { exportName: 'Label', props: {} },
        { exportName: 'Button', props: { type: 'submit', size: 'sm' } },
        { exportName: 'Avatar', props: { size: 'sm' } },
        {
          exportName: 'Clipboard',
          props: { layout: 'field', buttonLabel: 'Copy link' },
        },
      ],
      contentNote:
        'Use a real POST action with a named, visibly labeled email input and submit action. Render caller-owned quota and invited members with optional avatars, including empty or exhausted states. Put Clipboard in the footer with a caller-issued join URL; omit it when link sharing is unavailable. Keep invite authorization and quota enforcement on the server.',
    };
  if (id === 'nine-pagination-demo')
    return {
      exportName: 'Pagination',
      props: { siblings: 1, showLastPage: false, showDirectionLabels: true },
      contentNote:
        'Supply the current page, total count, and a function returning real page URLs. Show the first and neighboring numbers, a trailing ellipsis when additional pages are omitted, and named Previous and Next controls. Render the authoritative page number; no client-side router is required.',
    };
  if (id === 'nine-tooltip-custom-position-demo')
    return {
      exportName: 'Tooltip',
      props: {},
      parts: [{ exportName: 'Button', props: { size: 'sm', variant: 'outline' } }],
      contentNote:
        'Use one Tooltip with placement top, right, bottom, or left for each control. Keep the content descriptive and noninteractive. Supply one actual focusable trigger in the default slot. Side placements flip or wrap near viewport edges when needed.',
    };
  if (id === 'nine-popover-demo')
    return {
      exportName: 'Popover',
      props: {},
      slots: ['trigger'],
      parts: [{ exportName: 'Clipboard', props: { layout: 'field' } }],
      contentNote:
        'Give the native disclosure a meaningful label; the optional trigger slot is for a decorative glyph, never a nested Button. Provide the actual share URL and its label to Clipboard in the default content slot. Copy uses the Clipboard API only on request; the read-only URL remains selectable if copy is not available.',
    };
  const grouped = referenceGroupedAction(id);
  if (grouped) return grouped;
  const layout = referenceSkeletonComposition(id) ?? referenceLayout(id);
  if (layout) return layout;
  const avatar = referenceAvatar(id);
  if (avatar) return avatar;
  const group = referenceInputGroup(id);
  if (group) return group;
  const badgeComposition = referencePairedBadge(id) ?? referenceBadgeComposition(id);
  if (badgeComposition) return badgeComposition;
  const badge = referenceBadgeVariant(id);
  if (badge) return { exportName: 'Badge', props: badge };
  const alert = referenceAlertVariant(id);
  if (alert)
    return {
      exportName: 'Alert',
      props: alert.props,
      ...(alert.icon ? { slots: ['icon'] } : {}),
    };
  const progress = referenceProgressVariant(id);
  if (progress) return { exportName: 'Progress', props: progress };
  const heading = referenceHeadingVariant(id);
  if (heading) return { exportName: 'Heading', props: heading };
  const spinner = referenceSpinnerVariant(id);
  if (spinner) return { exportName: 'Spinner', props: spinner };
  return undefined;
}
