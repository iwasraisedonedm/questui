# Theme Contrast Review

## Purpose and Method

This historical review measured text-token contrast against the three shared surface tokens for the nine themes then shipped. Run `pnpm design:check` to screen the current manifest-defined palette set; that check is not new browser evidence. It uses the WCAG relative-luminance contrast formula. For normal text, WCAG 2.2 AA requires 4.5:1; large text has a 3:1 minimum. User-interface component boundaries and state indicators have separate non-text contrast considerations. See the W3C guidance for [Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

The measured set contains `fg`, `muted`, `accent`, `danger`, `warning`, and `success` against `bg`, `panel`, and `raised`. The table reports primary text on canvas and panel, the minimum muted-text pairing, the minimum accent/status pairing, the minimum focus-accent pairing, the minimum control-boundary pairing, and primary text on the accent-tinted surface. Values are rounded to two decimals. Vitesse's three-digit `panel` color is expanded to its equivalent six-digit value before calculation.

This is a token-pair screening pass, not a complete WCAG conformance audit. It does not measure every actual component foreground/background pairing, focus indicator shape and area, image content, browser rendering, or user-selected contrast overrides. Focus and controls need rendered review in the interaction audit.

## Results

| Theme | `fg` / `bg` | `fg` / `panel` | Minimum `muted` / surface | Minimum accent/status / surface | Weakest role pair | Minimum focus accent / surface | Minimum control boundary / surface | `fg` / `accent-strong` |
|---|---:|---:|---:|---:|---|---:|
| dark | 16.02 | 14.92 | 6.24 | 6.24 | muted / raised | 9.27 | 3.04 | 12.61 |
| light | 15.10 | 16.29 | 5.11 | 5.11 | muted / raised | 5.52 | 3.02 | 13.58 |
| amber | 14.79 | 13.82 | 6.27 | 6.27 | muted / raised | 10.28 | 3.01 | 10.85 |
| catppuccin | 11.34 | 12.14 | 5.65 | 5.43 | danger / raised | 6.19 | 3.01 | 8.69 |
| everforest | 7.38 | 6.40 | 4.50 | 4.50 | muted / raised | 4.70 | 3.01 | 5.66 |
| gruvbox | 10.75 | 8.45 | 4.51 | 4.50 | danger / raised | 5.20 | 3.04 | 6.43 |
| nord | 10.84 | 8.73 | 6.39 | 4.51 | success / raised | 4.52 | 3.01 | 8.73 |
| osmium | 12.48 | 11.20 | 5.59 | 4.52 | danger / raised | 8.03 | 3.03 | 7.97 |
| vitesse | 13.01 | 11.05 | 5.28 | 4.51 | danger / raised | 4.53 | 3.04 | 8.50 |

## Findings

- Primary text (`fg`) clears 4.5:1 on both `bg` and `panel` in every theme.
- Primary text and muted text clear 4.5:1 on every measured neutral surface in all nine themes.
- Accent and status text roles now clear 4.5:1 against all three neutral surfaces in each theme. Theme values were adjusted for the measured failures while preserving each palette's hue direction.
- The accent token clears 3:1 against every measured surface in every theme, with the weakest focus-accent pairing at 4.52:1 in Nord.
- The new `control-line` token clears 3:1 against every measured surface in every theme, with its weakest pairing at 3.01:1 in Amber, Catppuccin, Everforest, and Nord.
- The primary text on `accent-strong` clears 4.5:1 in all themes in this calculation.
- The subdued `line` token remains for decorative rules and quiet framing. Form controls, secondary controls, disclosure triggers, and their key boundaries now use the separate `control-line` role.

## Required Follow-up

1. Continue component-specific review of selected rows, alerts, badges, disabled and invalid states across all themes. The operations console exercises its shared border, focus, and degraded-status tokens in a composed interface; this does not replace inspection of each component's full composition.
2. Confirm focus indicator area, offset, and visible state geometry for the remaining controls. A numerical ratio alone cannot establish adequate focus appearance.
3. Retain redundant labels, shapes, or glyph cues; color alone must not carry status meaning.
4. Re-run the calculation if theme tokens or semantic pairings change.

The corrected text, status, focus-accent, and control-boundary token pairs meet the measured thresholds in all nine themes. The rendered operations-console pass also confirms that the selected service's keyboard ring and degraded-status label use the active theme tokens in all nine themes; dark and light versions were visually reviewed. Component-specific state review remains open in Phases 2.8 and 3.

## Tokyo Night additions

`tokyo-night-dark` and `tokyo-night-light` preserve the original Night and Day canvas colors and adapt control boundaries and text/status roles for web UI. [Upstream Night palette](https://github.com/folke/tokyonight.nvim/blob/main/extras/alacritty/tokyonight_night.toml) · [Upstream Day palette](https://github.com/folke/tokyonight.nvim/blob/main/extras/alacritty/tokyonight_day.toml)

The two new presets pass the same 23 stock role checks. Night's minimum text ratio is 4.71:1 and its minimum control-boundary ratio is 3.50:1. Day’s minima are 4.79:1 for text and 3.26:1 for control boundaries. These checks are for stock tokens, not every caller-supplied override.
