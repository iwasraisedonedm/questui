## ADDED Requirements

### Requirement: Keyboard bypass in documentation
The static documentation content pages SHALL expose a visible-on-focus skip link as the first keyboard stop with one reachable, focusable destination.

#### Scenario: Bypass navigation with JavaScript disabled
- **WHEN** a keyboard user activates the first link on a docs page
- **THEN** focus moves to the intended content fragment without a script
- **AND** pre-existing fragment destinations continue to work
