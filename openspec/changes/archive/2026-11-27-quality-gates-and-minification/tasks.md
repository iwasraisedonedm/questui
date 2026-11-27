## 1. Tooling and improvements
- [x] 1.1 Install and pin Biome with narrow lint and formatting checks.
- [x] 1.2 Expand Astro diagnostics and fix confirmed scope and source findings.
- [x] 1.3 Verify build minification and reserve space for displayed captures.
- [x] 1.4 Run repository validation, capture evidence and archive the completed change.

## Evidence
- Frozen offline install passed. Astro checked 461 files: zero errors or warnings, with three intentional IME compatibility hints. Biome checks 89 source inputs with no errors or warnings; 69 files were formatted.
- Build, inventory, registry, preview layout dimensions and packed static consumer passed. Normal output was measured against disabled compression/minification; no extra production minifier.
- [Project quality and byte measurements](../../../../docs/design/PROJECT-QUALITY.md). The installed linter stays out of the packed component library.
