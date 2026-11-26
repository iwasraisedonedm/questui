# Theme Contrast Review

## Purpose and Method

This review measures text-token contrast against the three shared surface tokens in every shipped theme. It uses the WCAG relative-luminance contrast formula. For normal text, WCAG 2.2 AA requires 4.5:1; large text has a 3:1 minimum. User-interface component boundaries and state indicators have separate non-text contrast considerations. See the W3C guidance for [Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

The measured set contains `fg`, `muted`, `accent`, `danger`, `warning`, and `success` against `bg`, `panel`, and `raised`. The table reports primary text on canvas and panel, the minimum muted-text pairing, the minimum accent/status pairing, the minimum focus-accent pairing, and primary text on the accent-tinted surface. Values are rounded to two decimals. Vitesse's three-digit `panel` color is expanded to its equivalent six-digit value before calculation.

This is a token-pair screening pass, not a complete WCAG conformance audit. It does not measure every actual component foreground/background pairing, focus indicator shape and area, image content, browser rendering, or user-selected contrast overrides. Focus and controls need rendered review in the interaction audit.

## Results

| Theme | `fg` / `bg` | `fg` / `panel` | Minimum `muted` / surface | Minimum accent/status / surface | Weakest role pair | Minimum focus accent / surface | `fg` / `accent-strong` |
|---|---:|---:|---:|---:|---|---:|
| dark | 16.02 | 14.92 | 6.24 | 6.24 | muted / raised | 9.27 | 12.61 |
| light | 15.10 | 16.29 | 5.11 | 5.11 | muted / raised | 5.52 | 13.58 |
| amber | 14.79 | 13.82 | 6.27 | 6.27 | muted / raised | 10.28 | 10.85 |
| catppuccin | 11.34 | 12.14 | 5.65 | 5.43 | danger / raised | 6.19 | 8.69 |
| everforest | 7.38 | 6.40 | 4.50 | 4.50 | muted / raised | 4.70 | 5.66 |
| gruvbox | 10.75 | 8.45 | 4.51 | 4.50 | danger / raised | 5.20 | 6.43 |
| nord | 10.84 | 8.73 | 6.39 | 4.51 | success / raised | 4.52 | 8.73 |
| osmium | 12.48 | 11.20 | 5.59 | 4.52 | danger / raised | 8.03 | 7.97 |
| vitesse | 13.01 | 11.05 | 5.28 | 4.51 | danger / raised | 4.53 | 8.50 |

## Findings

- Primary text (`fg`) clears 4.5:1 on both `bg` and `panel` in every theme.
- Primary text and muted text clear 4.5:1 on every measured neutral surface in all nine themes.
- Accent and status text roles now clear 4.5:1 against all three neutral surfaces in each theme. Theme values were adjusted for the measured failures while preserving each palette's hue direction.
- The accent token clears 3:1 against every measured surface in every theme, with the weakest focus-accent pairing at 4.52:1 in Nord.
- The primary text on `accent-strong` clears 4.5:1 in all themes in this calculation.
- The subdued `line` token is intentionally not treated as text or a universal component boundary. Its use on actual controls still needs a rendered review that considers adjacent fills and the visible focus state.

## Required Follow-up

1. Review actual control boundaries, focus rings, selected rows, alerts, badges, and status fills in all themes. The token-pair calculation does not replace inspection of each component's real foreground, fill, and border pairing.
2. Confirm focus indicator area, offset, and visible state geometry in rendered controls. A numerical ratio alone cannot establish adequate focus appearance.
3. Retain redundant labels, shapes, or glyph cues; color alone must not carry status meaning.
4. Re-run the calculation if theme tokens or semantic pairings change.

The corrected text-token set meets the measured thresholds, but full control and focus appearance review remains open. These remaining checks feed the theme and interaction work in the production-readiness roadmap.
