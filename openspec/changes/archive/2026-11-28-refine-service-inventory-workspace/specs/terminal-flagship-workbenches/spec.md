## ADDED Requirements

### Requirement: Connected service inventory hierarchy

The Service Inventory SHALL render a compact summary and filter toolbar as consecutive bands within the records workspace. The table SHALL be its primary surface, with a single rule between adjacent regions and readable, end-aligned numeric values.

#### Scenario: Operator scans the inventory

- **WHEN** the inventory displays the default table view
- **THEN** the full-snapshot chart occupies a short, subdued band with exact counts
- **AND** actionable links and focus retain accent emphasis without relying on color to communicate status
- **AND** summary and filters wrap on narrow screens while the table scrolls locally
