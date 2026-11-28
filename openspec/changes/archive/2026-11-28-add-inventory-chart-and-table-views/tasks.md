## Implementation and verification

- [x] Reuse the status chart and compact table while retaining filtered cards, direct links and no-JavaScript access.
- [x] Verify keyboard scroll, view restoration, exact chart counts, and reduced motion at narrow and wide viewports.
- [x] Build the copied-source starter and check catalog/registry parity. Update guides and archive.

Verification: pnpm validate and developer tooling passed. The standalone registry consumer built nine routes and retained the chart, table headers, and service links. Nine focused Chromium, Firefox, and WebKit browser cases passed, including keyboard horizontal scroll, view/filter restoration, chart counts, reduced motion, no-JavaScript records, and axe.
