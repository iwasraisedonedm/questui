# Docs keyboard entry and CSS family probe

## Keyboard entry

The docs shell now exposes a native **Skip to content** link as the first focusable control. It becomes visible when focused and lands on a single programmatically focusable target after repeated navigation. No client script, new dependency, or changes to existing fragments are required. The built verifier checks every content page and skips the playground redirect.

Run `pnpm test:keyboard` with the Playwright Chromium, Firefox and WebKit binaries installed. The smoke tests cover script-free keyboard entry on six representative routes at 320px, native date selection and dialog dismissal/focus restoration at 390px, and the existing directory/legacy fragment workflow. This is targeted engine coverage, not Safari device, accessibility technology, or full cross-browser certification. [W3C skip-link technique](https://www.w3.org/WAI/WCAG22/Techniques/general/G1)

## Four-component CSS benchmark

Same packed static Astro fixture, using Button, Badge, Box and DatePicker. The [earlier utility-only experiment](CSS-DELIVERY.md) kept almost all authored rules. This prototype instead isolated selected authored families while keeping Tailwind utilities for the same four source files.

| Emitted route stylesheet | Raw bytes | Gzip bytes |
|---|---:|---:|
| Existing full stylesheet | 117,756 | 21,289 |
| Private four-component candidate | 42,345 | 8,896 |

The candidate saved **58.2% gzipped**. The existing packed Chromium comparison matched representative computed styles, responsive tracks and DatePicker keyboard/focus behavior at 390px and 900px. This is a local probe, not proof of coverage for every variant or consumer.

To recreate the private slice, start with the existing `--compare-css` fixture, keep its Tailwind source list, theme and contract CSS, omit widget-region and motion CSS, and replace components.css with a temporary AST slice. Retain rules containing a `.tui-` class from `box|badge|date|control|label|action-contract|type-label|size` followed by a nonalphanumeric boundary, in original order and enclosing scopes. This kept 58 of 764 authored rule nodes in the probe. It is not a production selector-purge rule.

**Decision:** Keep `astro-tui-components/styles.css` exactly as it is. The measured result justifies a future explicitly owned optional family import, not publishing a selector-filtered build. Establish stable family ownership, compare variant/forced-color/reduced-motion behavior and preserve both packed and registry consumers before offering it. The full package CSS budget remains unmet.

**Follow-up:** The probe is historical. The [Essentials stylesheet](CSS-DELIVERY.md#supported-essentials-profile) uses explicit ownership, not the prototype selector filter.
