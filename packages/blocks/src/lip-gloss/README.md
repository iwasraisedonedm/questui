# Lip Gloss example studies

The `/catalog/lip-gloss/` gallery covers all 32 example programs under [Lip Gloss revision 22b09d7](https://github.com/charmbracelet/lipgloss/tree/22b09d7f356617c2ed6f9fa8a4bdd697c04effef/examples). Each maps to original Astro markup, a rendered specimen, and an install manifest at `/r/lip-gloss-<slug>.json`. Static and interactive variants retain separate source IDs.

Samples use the existing quesTUI semantic tokens. The color ramps and curved tree guides are scoped reference specimens, not defaults for application chrome. The chess position and all documents, samples, and reports are local fixtures. The terminal capability study simulates the visible readout only; it neither opens an SSH connection nor probes the system. No Go code, ANSI runtime, upstream data, or upstream artwork is required.

To verify the assembled collection, run `pnpm build` and `node scripts/verify-ui-catalog.mjs`.
