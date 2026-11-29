# Component Accessibility Audit

**Scope:** production-built component catalog and shared component stylesheet
**Audit date:** 2026-11-26
**Browser evidence:** Playwright with Chromium; the nine themes shipped at the time

## Result

The production catalog passed the automated checks described here in all nine themes. This is historical evidence about the rendered catalog and tested component states; it does not cover themes introduced after the audit. It is not a claim that every possible consumer composition conforms to WCAG 2.2 AA. Components expose slots and native attributes, so a consumer can still introduce inaccessible names, relationships, content, or state.

## Checks and evidence

| Area | Method and result | Related WCAG 2.2 guidance |
|---|---|---|
| Accessible names, roles, relationships, and common markup errors | `@axe-core/playwright` ran on the built `/components/` catalog in each theme with WCAG 2.0/2.1 A/AA and WCAG 2.2 AA rule tags. All nine theme runs passed with no reported violations. | 1.1.1, 1.3.1, 2.4.6, 4.1.2 (automated rules are partial checks, not full criterion determinations). |
| Theme contrast | The separate [theme contrast review](THEME-CONTRAST-REVIEW.md) measured text, status, control-boundary, and focus-token pairs across all nine themes. It records the measured ratios and corrections. | 1.4.3 Contrast (Minimum), 1.4.11 Non-text Contrast. |
| Keyboard focus visibility and pointer target size | Browser assertions checked the tested interactive controls for a visible focus treatment and a rendered target of at least 24 by 24 CSS pixels in every theme. | 2.4.7 Focus Visible; 2.5.8 Target Size (Minimum). WCAG 2.2 allows exceptions, but this catalog check uses the 24-pixel size as its project acceptance target. |
| Motion preference | With `prefers-reduced-motion: reduce`, browser assertions confirmed decorative spinner and block-loader animation, tooltip transition, and drawer animation are disabled. | User preference support; WCAG 2.2 SC 2.3.3 Animation from Interactions is Level AAA, not part of the AA conformance claim. |
| Interaction contracts | The [interaction suite](../../tests/interactions/component-interactions.spec.mjs) exercised keyboard navigation, focus return, form values and reset, disabled and boundary states, selection, dismissal, and clipboard outcomes. All 15 scenarios passed in Chromium. | Relevant to 2.1.1 Keyboard, 2.4.3 Focus Order, 3.2.1 On Focus, 3.2.2 On Input, and 4.1.2 Name, Role, Value; checks cover the named scenarios only. |

The suite is reproducible with `pnpm test:interactions`. Alongside 15 component behavior scenarios, it exercises three reference-console workflows across the supported viewport widths, theme selector, filtering, selection, and local action flow. The command builds and serves production output so results include generated package CSS and the documented catalog markup.

## Coverage limits

- Automated runs use Chromium only. Firefox, WebKit, browser/OS high-contrast modes, and physical touch devices were not tested.
- No screen reader or other assistive technology was used. The axe scan cannot establish that announcements, reading order, or every name/relationship is useful in actual assistive-technology use.
- The axe scan covers the component catalog's default rendered state. Interactive alternatives and edge states are covered only where a dedicated Playwright scenario exercises them; this is not exhaustive state-space coverage.
- Theme-specific contrast evidence comes from the separate token review. The automated accessibility scan does not independently measure all possible foreground/background combinations in every consumer composition.
- WCAG criteria apply to a complete experience. This library audit is a component-level contribution to a consumer's review, not a library-wide or product-level conformance certification.

## Follow-up before a conformance claim

Before advertising formal WCAG conformance, test representative consuming applications with keyboard-only navigation and screen readers on supported browser/OS combinations, review consumer-provided labels and error messaging, and evaluate actual compositions and states against the complete criteria. Re-run this audit when shared semantics, focus treatment, theme tokens, or interaction contracts change.

## References

- [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/)
- [Understanding Target Size (Minimum), SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)
- [Understanding Focus Not Obscured (Minimum), SC 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum)
- [Understanding Animation from Interactions, SC 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions)
