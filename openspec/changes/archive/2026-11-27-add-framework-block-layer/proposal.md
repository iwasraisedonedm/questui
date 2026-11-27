# Proposal: framework boundaries and installable terminal blocks

## Why
A component library needs a clear composition boundary before larger application templates can share it. The first block library should reuse the comprehensive design system and real Astro behavior, without publishing packages or inventing a second theme or installer.

## What changes
- Define framework layer ownership and enforce the token → component → block dependency direction.
- Provide one installable task-specific reference for each of the 15 block categories, built on five shared composition types.
- Integrate block metadata, details, static registry entries and verified local managed installation. Preserve the 356-component registry and existing selectors.
- The initial 15-block pass was expanded to 150 in the same capability. Flagship applications, external integrations, publishing and CI are tracked separately.

## Capabilities
- terminal-block-library
