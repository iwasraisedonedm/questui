# terminal-theme-system Specification

## Purpose

Define the shared visual tokens and terminal presentation rules used across the component library.

## Requirements

### Requirement: Shared theme tokens

The theme MUST expose consistent colors, typography, borders, spacing, focus treatment, and component state tokens through the existing Tailwind CSS v4 and CSS-variable approach. It MUST provide the scoped presets `dark`, `light`, `amber`, `catppuccin`, `everforest`, `gruvbox`, `nord`, `osmium`, `vitesse`, `tokyo-night-dark`, and `tokyo-night-light`. Presets SHALL remain opt-in and preserve consumer token overrides.

#### Scenario: Consumer applies a supported theme

- **WHEN** a consumer selects a supported TUI theme on a wrapper
- **THEN** nested components inherit the corresponding colors and foreground/background contrast

#### Scenario: Consumer uses a Tokyo Night preset

- **WHEN** a consumer selects either Tokyo Night variant on a wrapper
- **THEN** its semantic colors and matching native control scheme are scoped to that wrapper
- **AND** the default appearance and other presets remain unchanged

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
- **THEN** it renders two 4px outer rails with a 2px gap, a 2px solid primary region and a 1px solid nested widget
- **AND** focus and shared seams remain governed separately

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
