# terminal-theme-system Specification

## Purpose

Define the shared visual tokens and terminal presentation rules used across the component library.

## Requirements

### Requirement: Shared theme tokens

The theme SHALL expose semantic CSS and Tailwind v4 tokens, all variants of Nord, Arc, Tokyo Night, Catppuccin, Rosé Pine, Everforest, and Gruvbox, and all existing preset IDs. Nord Dark SHALL be the default. The default canvas, panel, and raised surfaces SHALL use distinct Nord Polar Night 0, Nord 1, and Nord 2 values. Existing registry settings and consumer overrides SHALL be preserved.

#### Scenario: Consumer applies a supported theme

- **WHEN** a consumer selects a supported TUI theme on a wrapper
- **THEN** nested components inherit the corresponding colors and matching native control scheme
- **AND** the consumer can still override semantic variables

#### Scenario: Consumer uses a Tokyo Night preset

- **WHEN** a consumer selects Night, Storm, Moon, or Day on a wrapper
- **THEN** it applies the corresponding palette and native scheme only within that wrapper

#### Scenario: A project loads without a selected theme

- **WHEN** there is no explicit preset or recorded project selection
- **THEN** the stylesheet root, documentation and freshly scaffolded registry consumers render Nord
- **AND** explicitly selecting `dark` still uses its original palette

#### Scenario: Reader sets a documentation palette

- **WHEN** a reader chooses a known palette in the docs
- **THEN** the docs remember that choice across interactive pages without overwriting a specimen-specific selection
- **AND** the script-free directory renders the default without loading a preference script

### Requirement: Consistent component styling

Components MUST use shared theme tokens for their normal, interactive, disabled, invalid, and focus states instead of unrelated hard-coded palettes.

#### Scenario: Theme changes across a composed interface

- **WHEN** a consumer switches the wrapper theme
- **THEN** all library components update coherently without changing their structure or API

### Requirement: Optional cell-relative rhythm
The shared contract SHALL expose opt-in cell-relative spacing for terminal-aligned compositions while retaining existing rem-based tokens and accessible control minima.
#### Scenario: Consumer opts into cell alignment
- **WHEN** a consumer uses the cell recipes in a monospace context
- **THEN** horizontal and vertical rhythm follow character advance and line height respectively
- **AND** text can wrap, scale and reflow without requiring a fixed character grid

#### Scenario: Existing consumer
- **WHEN** a consumer does not use cell recipes
- **THEN** existing layout, theme names, density names and public APIs remain compatible

### Requirement: Layered token architecture
The library SHALL define primitive, semantic and component token layers with resolvable aliases and preserve legacy token names.
#### Scenario: Author changes a shared role
- **WHEN** a semantic token changes
- **THEN** dependent component aliases resolve without duplicated literals or broken references
- **AND** the existing design gate detects missing references, cycles and CSS parity errors

### Requirement: Opt-in workspace frame hierarchy
The contract SHALL expose square frame styles for a deliberately framed workspace, a primary task region and ordinary nested widgets, without changing default perimeter widths.

#### Scenario: A workbench opts in
- **WHEN** a composition uses the workspace, region and normal frame styles
- **THEN** it renders a 6px-total double workspace border (two 2px rails with a 2px gap), a 1.5px solid primary region and a 1px solid nested widget, subject to native device-pixel snapping
- **AND** focus and shared seams remain governed separately

#### Scenario: A titled region nests inside a titled workspace
- **WHEN** a workbench supplies optional border titles to its workspace and task region
- **THEN** the workspace title interrupts its double border at logical inline start and the region title interrupts its single border at logical inline end
- **AND** a 1px widget border stays uninterrupted while semantic in-flow labels remain available
- **AND** titles mirror in right-to-left layouts, match the frame surface, and wrap without hiding the body

### Requirement: Evidence-based benchmarking
Reference-derived design recommendations SHALL identify source and observed versus inferred values; DTCG interchange SHALL be distinguished from internal CSS-specific tokens.
#### Scenario: A reference site is benchmarked
- **WHEN** visual patterns are extracted
- **THEN** the report records observation context, provenance and adoption decisions rather than treating all observed styles as brand requirements.

### Requirement: Validated custom palette authoring
The reference workbench SHALL validate the complete opaque semantic role set and use the same contrast requirements as the stock preset gate. It SHALL keep the last passing preview isolated from the page and expose role JSON only for a passing draft.

#### Scenario: An author enters a failing color pair
- **WHEN** an author changes the draft to a malformed color or a sub-threshold pair
- **THEN** the previously passing preview remains unchanged, the draft is reported invalid, and its export stays empty
