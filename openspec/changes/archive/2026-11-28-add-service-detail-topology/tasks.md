## Implementation and verification

- [x] Add directional links and reuse ServiceTopology on the shared detail layout.
- [x] Update the starter's registry selectors and consumer guide.
- [x] Verify the static starter and run the focused browser checks.

Verification: pnpm validate passed; the standalone registry starter built all nine routes and rendered the three expected Event ingest edges and links. All 15 focused checks passed across Chromium, Firefox, and WebKit, including local keyboard scrolling, text and navigation without JavaScript, and axe checks. Reviewed rendered desktop and narrow Tokyo Night layouts.
