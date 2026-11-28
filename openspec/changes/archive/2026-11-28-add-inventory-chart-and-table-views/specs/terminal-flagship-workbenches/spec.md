## ADDED Requirements

### Requirement: Service inventory snapshot chart and views

The inventory SHALL present an accurately labeled status chart of the complete snapshot with accessible exact counts, a native compact table, and an optional card view using the same service data. The chart and all table record links SHALL be available without JavaScript. At narrow sizes the table SHALL scroll locally and be keyboard reachable.

#### Scenario: Operator switches the view of filtered records
- **WHEN** an operator filters records, changes the view, opens a record and returns with browser Back
- **THEN** the view and filters are restored and the status chart still reflects the entire snapshot
- **AND** the operator can switch views without waiting for animation or losing focus on the view control

#### Scenario: Reader prefers reduced motion
- **WHEN** an operator disables motion via system preference
- **THEN** the view switch is immediate and communicates the same visible content without animation
