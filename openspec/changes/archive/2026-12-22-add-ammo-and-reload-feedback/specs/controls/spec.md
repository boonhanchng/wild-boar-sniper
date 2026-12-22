## ADDED Requirements

### Requirement: Ammo And Reload Feedback

The system SHALL show the rounds left and the magazine size as a number beside the weapon buttons, and SHALL show reload progress as a ring that sweeps around the reload button for the length of the reload.

#### Scenario: Rounds left

- **GIVEN** a magazine of 5 with 3 rounds left
- **WHEN** the player looks at the weapon buttons
- **THEN** the ammo count reads `3/5`

#### Scenario: Empty magazine

- **WHEN** the last round is fired
- **THEN** the ammo count reads `0/5` in a warning colour

#### Scenario: Reloading

- **WHEN** a reload is halfway through
- **THEN** the ring around the reload button is half complete
- **AND** the ring disappears when the reload ends
