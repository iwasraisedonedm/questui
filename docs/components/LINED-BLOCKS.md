# Lined marketing and application blocks

[Chánh Đại’s blocks catalog](https://chanhdai.com/blocks) is a layout reference, not a dependency. These replacements use terminal linework, original fixtures, canonical tokens and library components. They add no client framework or new runtime dependency. There is no autoplay, copied logo artwork, glow effect or embedded game. The catalog is for Astro consumers; the browser receives HTML and CSS for the composed specimen, with native interactions.

| Reference | TUI composition | Browser behavior |
| --- | --- | --- |
| Hero 01 | `block/lined-hero` | Button links next to a node diagram with a text equivalent. |
| Social Proof 01 | `block/lined-partner-rail` | One focusable, manually scrollable strip. |
| Social Proof 02 | `block/lined-partner-groups` | Explicitly named groups with keyboard-operable disclosures. |
| Social Links 01 | `block/lined-social-links` | Full-cell links in a grid with one seam between cells. |
| Metrics 01 | `block/lined-metrics` | Stat cards and an optional line chart with exact values in a table. |
| Team 01 | `block/lined-team` | Square monograms, roles and bios instead of glow. |
| Testimonials 01 | `block/lined-testimonial-rails` | Up to two independently scrollable quote lanes. |
| Testimonials 02 | `block/lined-testimonial-ledger` | Ruled quote rows with attribution. |
| Experience 01 | `block/editorial-work-ledger` | Existing dated rows with optional links and details; no duplicate. |
| Blog 01 | `block/lined-journal-cards` | Responsive article cards with optional caller-supplied media. |
| Blog 02 | `block/lined-journal-index` | Image-free publication rows. |
| Not Found 01 | `block/lined-route-recovery` | A terminal missing-route diagnostic and clear recovery links instead of a game. The caller sets the HTTP 404 status. |
| Login 01 | `block/lined-sign-in` | Native POST form; only enabled with a trusted same-origin path starting with a single slash. The host owns authentication, rate limiting, CSRF, validation, and session handling. |

All content comes from the caller. Sample metrics, quotes, and organizations are fictional. Optional logo assets and images belong to the caller, who supplies alternative text as appropriate. If a sign-in endpoint expects a CSRF field, pass a server-issued value through `hiddenFields`. Do not pass secrets or duplicate credential names. For an integration preview, leave `action` unset so credential controls remain disabled.

From a built copy of the source repository:

```sh
pnpm tui add block/lined-journal-index --target /path/to/astro-project --registry apps/docs/dist/r --diff
# After verifying the install plan, repeat with --apply.
```

Open `/blocks/lined-specimen/` for the composed studio homepage. It places seven sections inside the canonical 6 / 1.5 / 1 hierarchy. Individual sections also work out of context, including in narrow layouts. See `/blocks/` for each preview and registry item.
