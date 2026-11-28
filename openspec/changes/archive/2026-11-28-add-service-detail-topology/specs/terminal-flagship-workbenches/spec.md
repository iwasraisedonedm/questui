## ADDED Requirements

### Requirement: Service detail dependency map

A service detail SHALL expose only its direct dependencies and direct dependents from the same snapshot, with native links to those records and a static text equivalent of the diagram's direction. An isolated service SHALL use an empty state instead of a diagram. The diagram SHALL scroll locally at narrow widths, with keyboard access.

#### Scenario: Operator inspects Event ingest

- **WHEN** the operator opens Event ingest in the docs or Infrastructure Console starter
- **THEN** it lists Queue worker as a dependency and Edge gateway and Report export as dependents
- **AND** the diagram points each arrow from the depending service to its dependency and excludes unrelated or transitive services
- **AND** the map, text and record links remain available without JavaScript
