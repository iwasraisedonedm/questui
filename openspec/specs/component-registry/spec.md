# component-registry Specification

## Purpose

The component registry lets consuming projects discover and retrieve every Astro component exported by the TUI package.

## Requirements

### Requirement: Registry index covers every exported component

The registry index SHALL include every component exported by the package exactly once, alongside the terminal theme item.

#### Scenario: Consumer lists all registry items

- **WHEN** a consumer requests the registry index
- **THEN** the response contains one item for every exported component and one theme item
- **AND** each component item uses its lowercase component name

### Requirement: Registry item provides component source

The registry SHALL provide a retrievable item for each exported component with its source content and target path.

#### Scenario: Consumer retrieves an exported component

- **WHEN** a consumer requests an item using an exported component's lowercase name
- **THEN** the response contains that component's Astro source and its install target

#### Scenario: Consumer requests an unknown component

- **WHEN** a consumer requests an item name that is not exported
- **THEN** the registry responds with HTTP 404
