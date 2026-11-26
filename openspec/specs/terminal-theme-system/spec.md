# terminal-theme-system Specification

## Purpose

Define the shared visual tokens and terminal presentation rules used across the component library.

## Requirements

### Requirement: Shared theme tokens

The theme MUST expose consistent colors, typography, borders, spacing, focus treatment, and component state tokens through the existing Tailwind CSS v4 and CSS-variable approach. It MUST provide the scoped presets `dark`, `light`, `amber`, `catppuccin`, `everforest`, `gruvbox`, `nord`, `osmium`, and `vitesse`.

#### Scenario: Consumer applies a supported theme

- **WHEN** a consumer selects a supported TUI theme on a wrapper
- **THEN** nested components inherit the corresponding colors and foreground/background contrast

### Requirement: Consistent component styling

Components MUST use shared theme tokens for their normal, interactive, disabled, invalid, and focus states instead of unrelated hard-coded palettes.

#### Scenario: Theme changes across a composed interface

- **WHEN** a consumer switches the wrapper theme
- **THEN** all library components update coherently without changing their structure or API
