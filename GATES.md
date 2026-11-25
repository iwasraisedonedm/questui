# Gates: TUI component reference and library

OWNS: openspec/**, docs/references/**, packages/ui/src/**, apps/docs/src/**, GATES.md

Scope: Create a source-backed registry from every supplied reference, then expand and document the Astro terminal UI component package.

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
