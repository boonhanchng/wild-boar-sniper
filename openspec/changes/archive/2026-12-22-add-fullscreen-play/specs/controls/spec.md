## ADDED Requirements

### Requirement: Full-Screen Play

The system SHALL be installable to the home screen so that it launches full screen in landscape without browser bars, SHALL enter full screen when a hunt starts on browsers that allow a page to do so, and SHALL tell the player to add the game to the home screen when neither applies.

#### Scenario: Launched from the home screen

- **GIVEN** the game was added to the home screen
- **WHEN** the player launches it from there
- **THEN** it opens full screen in landscape with no address bar
- **AND** no home-screen hint is shown

#### Scenario: Browser allows full screen

- **GIVEN** the game is open in a browser tab that allows a page to go full screen
- **WHEN** the player taps the start button
- **THEN** the game enters full screen
- **AND** no home-screen hint is shown

#### Scenario: Browser does not allow full screen

- **GIVEN** the game is open in a browser tab that does not allow a page to go full screen
- **WHEN** the title screen is shown
- **THEN** a hint tells the player to add the game to the home screen to play full screen
