## MODIFIED Requirements

### Requirement: Shared theme tokens

The theme MUST expose consistent colors, typography, borders, spacing, focus treatment, and component state tokens through the existing Tailwind CSS v4 and CSS-variable approach. It MUST provide the scoped presets `dark`, `light`, `amber`, `catppuccin`, `everforest`, `gruvbox`, `nord`, `osmium`, `vitesse`, `tokyo-night-dark`, and `tokyo-night-light`. Presets SHALL remain opt-in and preserve consumer token overrides.

#### Scenario: Consumer applies a supported theme

- **WHEN** a consumer selects a supported TUI theme on a wrapper
- **THEN** nested components inherit the corresponding colors and foreground/background contrast

#### Scenario: Consumer uses a Tokyo Night preset

- **WHEN** a consumer selects either Tokyo Night variant on a wrapper
- **THEN** its semantic colors and matching native control scheme are scoped to that wrapper
- **AND** the default appearance and other presets remain unchanged
