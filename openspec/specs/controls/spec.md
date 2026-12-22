# controls Specification

## Purpose

Defines how the player aims, scopes and fires on a touch screen held in landscape.

## Requirements

### Requirement: Touch Aiming

The system SHALL move the aim point when the player drags on the screen, keep it inside the world, and keep it visible by scrolling the view.

#### Scenario: Dragging pans the aim

- **WHEN** the player drags a finger to the right on the play area
- **THEN** the aim point moves right and the view scrolls with it

#### Scenario: Aim stays inside the world

- **WHEN** the player keeps dragging past the edge of the world
- **THEN** the aim point stops at the edge

### Requirement: Scope

The system SHALL toggle a zoomed scope view with a scope button, showing a scope overlay centred on the aim point with a slight sway.

#### Scenario: Scoping in

- **WHEN** the player taps the scope button
- **THEN** the view zooms in and the scope overlay is shown

#### Scenario: Scoping out

- **GIVEN** the scope is active
- **WHEN** the player taps the scope button again
- **THEN** the view returns to normal zoom

### Requirement: On-Screen Buttons

The system SHALL provide fire, scope and reload buttons that work while another finger is aiming, and SHALL NOT treat a touch on a button as an aiming drag.

#### Scenario: Fire while aiming

- **GIVEN** one finger is dragging to aim
- **WHEN** another finger taps the fire button
- **THEN** a shot is fired at the aim point

### Requirement: Landscape Only

The system SHALL ask the player to rotate the device when it is held in portrait.

#### Scenario: Portrait device

- **WHEN** the page is shown on a portrait screen
- **THEN** a rotate-your-device message covers the game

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
