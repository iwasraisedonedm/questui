# Terminal developer tooling

## ADDED Requirements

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
