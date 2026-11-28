## ADDED Requirements

### Requirement: Offline service inventory composition

The infrastructure workbench SHALL expose a searchable inventory and statically addressable service records composed from existing registry components. It SHALL distinguish a measured zero from missing telemetry and SHALL NOT query or mutate live services.

#### Scenario: Operator drills into a filtered result

- **WHEN** a reader combines status and text filters and opens a matching service
- **THEN** the detail route displays the selected service, ownership and recorded information
- **AND** browser Back restores the filter state
- **AND** with JavaScript disabled, the unfiltered inventory and all detail links remain available

#### Scenario: Consumer adopts the composition

- **WHEN** the app is built in a standalone Astro consumer with the named copied-source registry items
- **THEN** the inventory and detail routes compile without the package or the provider's workspace aliases
