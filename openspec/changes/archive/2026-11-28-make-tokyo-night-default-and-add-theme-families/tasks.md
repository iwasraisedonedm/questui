## Implementation and verification

- [x] Add complete palette families and generate the default from canonical tokens; pass semantic contrast and explicit legacy compatibility.
- [x] Switch the documentation, shared CSS and fresh source installs to Tokyo Night Night; preserve scoped customization and current installer settings.
- [x] Verify the chooser, native schemes, no-JavaScript default, isolated installations and CSS profiles; update guides and archive.

Verification: all 20 preset IDs passed 460 semantic contrast pairs. Chromium, Firefox and WebKit passed palette family discovery, saved choice navigation, script-free default, and Service Inventory checks. The workbench rendered all palettes with their native schemes and retained isolated preview controls. The copied-source starter and packed CSS profiles built and verified the new default and classic dark compatibility. Essentials measured 38,744 bytes raw and 8,151 bytes gzip.
