## MODIFIED Requirements

### Requirement: Shared theme tokens

The theme SHALL expose semantic CSS and Tailwind v4 tokens, all variants of Tokyo Night, Catppuccin, and Rosé Pine, and all existing preset IDs. Tokyo Night Night SHALL be the default. Existing registry settings and consumer overrides SHALL be preserved.

#### Scenario: Consumer applies a supported theme

- **WHEN** a consumer selects a supported TUI theme on a wrapper
- **THEN** nested components inherit the corresponding colors and matching native control scheme
- **AND** the consumer can still override semantic variables

#### Scenario: Consumer uses a Tokyo Night preset

- **WHEN** a consumer selects Night, Storm, Moon, or Day on a wrapper
- **THEN** it applies the corresponding palette and native scheme only within that wrapper

#### Scenario: A project loads without a selected theme

- **WHEN** there is no explicit preset or recorded project selection
- **THEN** the stylesheet root, documentation and freshly scaffolded registry consumers render Tokyo Night Night
- **AND** explicitly selecting `dark` still uses its original palette

#### Scenario: Reader sets a documentation palette

- **WHEN** a reader chooses a known palette in the docs
- **THEN** the docs remember that choice across interactive pages without overwriting a specimen-specific selection
- **AND** the script-free directory renders the default without loading a preference script
