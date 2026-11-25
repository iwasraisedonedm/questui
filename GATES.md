# Gates: TUI component reference and library

OWNS: openspec/**, docs/references/**, packages/ui/src/**, packages/ui/README.md, apps/docs/src/**, scripts/verify-component-registry.mjs, GATES.md

Scope: Maintain the source-backed TUI component library and reference registry, and ensure every exported component is discoverable through the registry and package README.

- [x] G1: The OpenSpec change validates against the repository schema.
  CHECK: openspec validate expand-astro-tui-component-library --strict
  EXPECT: Change 'expand-astro-tui-component-library' is valid
  EVIDENCE: automatic-evidence=v1; definition-sha256=858692cdbf9c5004315561b3b1b9adfd41d6a3a23473e8ce92fa50dac81ccc1b; exit=0; EXPECT=matched; output-sha256=02bafd561617ba1fed875c9064f25708c5e17f5b273fb899941e65b43ea2e1f4; output-bytes=53; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=262416311eda/27 entries

- [x] G2: The docs app check succeeds after the component and registry changes.
  CHECK: pnpm check
  EXPECT: 0 warnings
  EVIDENCE: automatic-evidence=v1; definition-sha256=0f3cdc23ab674d0f5662e1e8d47ddf17c6673b640d4763e95d0c04395e0237b4; exit=0; EXPECT=matched; output-sha256=e41a75b2cdef0323418571bad652e453902dd8380616a207bda3d22ca9893f33; output-bytes=279; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=262416311eda/27 entries

- [x] G3: The package and docs production build succeeds.
  CHECK: pnpm build
  EXPECT: Complete!
  EVIDENCE: automatic-evidence=v1; definition-sha256=3f50223bd80020cfeb22cefdeb8f478ef02516c457492bc981f1ecf104e31430; exit=0; EXPECT=matched; output-sha256=6daebc19b9782289e5a2048aea2c2337681934140e27e0b1e7229fa55ccc4941; output-bytes=1420; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=262416311eda/27 entries

- [x] G4: Every supplied reference has an evidence entry and requested screenshot/source link.
  EVIDENCE: 102 unique URL records each resolve to a captured-page note and screenshot; all 45 component rows link to local Astro source and inspected upstream page/source. The reference validator found no missing files or empty page notes.

- [x] G5: The rendered component examples and interaction states were reviewed against reference evidence.
  EVIDENCE: Chrome screenshot `docs/references/assets/local-component-gallery.png` reviewed. Dialog, drawer, calendar, tabs, slider, tree and combobox states were opened or changed in Chrome; behavior checks are recorded in the registry. Local Chrome page-error output was empty.

- [x] G6: Built registry index and item routes cover every package export.
  CHECK: pnpm build && node scripts/verify-component-registry.mjs registry
  EXPECT: registry verification passed: 45
  EVIDENCE: automatic-evidence=v1; definition-sha256=d66e5ede0eb27afcd7a691696d793e27ff74dd929e4f0917636128c6ad489902; exit=0; EXPECT=matched; output-sha256=53dbfa8b6f2053a8e88a45fcdd7c054a857c095c36b5b6480e1cab5e8dbe85c7; output-bytes=2945; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=262416311eda/27 entries

- [x] G7: Package README inventories every exported component and theme.
  CHECK: node scripts/verify-component-registry.mjs readme
  EXPECT: README inventory verification passed: 45 components, 9 themes
  EVIDENCE: automatic-evidence=v1; definition-sha256=c77309ad070a2b2f52dbb21e861b84aa4fbe5fec78dfee02e363dc9e20daae06; exit=0; EXPECT=matched; output-sha256=42e282fadf4a0cd103c010f359c6c6ec771582a696e1353a1370765b197be3f4; output-bytes=62; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=262416311eda/27 entries

- [x] G8: The change validates and the full docs app checks and builds.
  CHECK: openspec validate complete-component-registry-and-readme --strict && pnpm check && pnpm build
  EXPECT: Complete!
  EVIDENCE: automatic-evidence=v1; definition-sha256=2eed852d773f5b58614cd1a05b09c3954432147a8dcb71d0166f921d1c3fbe9e; exit=0; EXPECT=matched; output-sha256=ea884e3a127368ca5b3b92140233501d71e5217374f95892f48731d94ce39d1a; output-bytes=3226; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=262416311eda/27 entries
