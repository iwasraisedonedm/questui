# terminal-developer-tooling Specification

## Purpose

Specify local discovery, starter creation, interactive component examples, keyboard navigation, and a read-only registry bridge for developers and their tools.

## Requirements

### Requirement: Unified starter and registry CLI
The CLI SHALL expose listing and dry-run-first starter creation without modifying an existing destination. Registry search and inspect SHALL use only a verified local registry and report named metadata.

#### Scenario: The output already exists
- **WHEN** a starter create application is explicitly requested for an existing directory
- **THEN** it is rejected without changes

### Requirement: Deterministic discovery metadata
The docs build SHALL expose machine-readable component, block and starter catalogs generated from their canonical source inventories. Counts and registry selectors SHALL match built entries.

#### Scenario: A maintainer reads the starter index after a build
- **WHEN** the docs build generates the starter catalog
- **THEN** each starter selector resolves to an item in the built local registry

### Requirement: Read-only MCP discovery
The stdio agent interface SHALL offer local registry search and inspection plus starter listing and inspection. It SHALL not return source payloads, accept arbitrary filesystem paths in tool arguments, write, make requests or execute commands.

#### Scenario: A caller passes a path as a registry selector
- **WHEN** a tool receives a selector outside the supported names
- **THEN** it returns an error and does not read anything outside the chosen local registry

### Requirement: Interactive component playground
The docs SHALL provide a live, directly addressable specimen for DataGrid, Input, Tabs, Button and CommandPalette. Palette and density changes SHALL affect only the specimen and remain readable in the URL. Each specimen SHALL provide the corresponding package usage and named local registry install command.

#### Scenario: A reader compares two components
- **WHEN** the reader selects a palette and density and switches specimens
- **THEN** the new specimen uses the same settings and provides its own source and command for copying

### Requirement: Opt-in command keyboard navigation
CommandPalette SHALL support an opt-in Control+K or Command+K opener alongside the visible button. The chord SHALL NOT displace a text editor, composition session, already-handled event, or open modal. The standalone Developer Workbench SHALL demonstrate both route navigation and links to local focus targets without executing commands or contacting any service.

#### Scenario: An operator finds a workbench task without using a pointer
- **WHEN** the operator opens the palette and searches for a local task
- **THEN** Enter follows its link and keyboard focus reaches the task
- **AND** Escape cancels search and returns focus to the opener without navigating

### Requirement: Copy-owned theme transactions
Preset selection and theme-only undo SHALL leave unrelated copied-source bytes and tracked digests unchanged. Audit SHALL still report all managed drift. Operations that can affect other managed files SHALL keep full conflict checks.

#### Scenario: Changing a theme after editing a copied component
- **WHEN** a user edits a copied Button, applies an alternate preset, applies the same preset again, and rolls back
- **THEN** rollback restores the preceding preset without reverting or adopting the Button edit
- **AND** audit still reports the Button edit

#### Scenario: The managed theme configuration has a local conflict
- **WHEN** the user modifies the managed theme JSON outside the CLI
- **THEN** preset selection and rollback SHALL refuse to replace it

### Requirement: Standalone Infrastructure Console service inventory
The Infrastructure Console starter SHALL include an app-owned inventory and statically rendered detail records built from existing local registry sources, alongside its original overview and incidents pages.

#### Scenario: User follows a service record in the standalone starter
- **WHEN** a user scaffolds the starter, installs the listed registry sources and builds it without a package import
- **THEN** Services is discoverable from the console and each fixture has a direct link
- **AND** browser Back restores search and status while the records remain reachable without JavaScript
- **AND** a measured zero is distinct from a missing measurement
