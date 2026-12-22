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
