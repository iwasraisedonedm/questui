## Context
The browser, not an Astro adapter, owns interaction after the static HTML is built. The calendar's selection and keyboard focus can diverge. Application pane layouts need to respond to the space allocated by the consumer rather than the global viewport.

## Goals / Non-Goals
- Preserve native input and existing public props/slots; separate focus from a committed date.
- Reuse the available-width inset widget recipe; leave no placeholder tracks for absent slots.
- Keep static output as the verified baseline. No SSR adapter, general layout engine, hosted CI, or public release.

## Decisions
A single enabled day is in the calendar grid's sequential tab order. Selection, then today, then the first enabled day in the rendered month determine entry. No selectable date means no grid tab stop. Moving focus does not change the input. Non-modal Tab follows the document; Escape returns to the trigger. Layout slots render in existing DOM order; the subsequent widget owns the one adjoining seam.

## Risks / Trade-offs
Browser fixtures prove the tested scope only. They supplement, not substitute for, real assistive-technology and device checks.
