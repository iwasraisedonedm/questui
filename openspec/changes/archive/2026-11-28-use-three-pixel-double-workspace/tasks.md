## Implementation and verification

- [x] Update the frame CSS, tokens, docs, and audits to exact 3/2/1 geometry.
- [x] Confirm rendered width, title alignment, and isolated starter build.

Verification: pnpm validate, audit fixtures, token validator, and isolated Infrastructure Console starter passed. Fifteen focused checks across Chromium, Firefox and WebKit verified the native 3px double border without an extra rail, 2px/1px inner widths, alternating title masking and RTL, legacy card hooks, and all five widget batches at 320px. Reviewed the rendered Tokyo Night frame.
