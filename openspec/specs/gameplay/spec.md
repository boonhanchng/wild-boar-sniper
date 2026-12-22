# gameplay Specification

## Purpose

Defines the rules of the hunt: how shots hit, what they score, how the rifle and the boars behave, and how levels are won or lost.

## Requirements

### Requirement: Hit Classification

The system SHALL classify a shot at a world point against a boar as a head hit, a body hit or a miss, using hit shapes that follow the boar's position, size and facing direction.

#### Scenario: Head hit on a boar facing right

- **GIVEN** a live boar facing right
- **WHEN** a shot lands on the front part where its head is
- **THEN** the shot is classified as a head hit

#### Scenario: Head position mirrors with direction

- **GIVEN** a live boar facing left
- **WHEN** a shot lands where the head of a right-facing boar would be
- **THEN** the shot is not classified as a head hit

#### Scenario: Shot outside the boar

- **WHEN** a shot lands outside both hit shapes
- **THEN** the shot is classified as a miss

#### Scenario: Dead boar cannot be hit

- **GIVEN** a dead boar
- **WHEN** a shot lands on it
- **THEN** the shot is classified as a miss

### Requirement: Damage And Scoring

The system SHALL kill a boar on any head hit, SHALL kill a normal boar on one body hit and a boar king on two body hits, and SHALL award more points for head hits, for farther lanes and for the boar king.

#### Scenario: Body kill in the near lane

- **WHEN** a normal boar in the near lane is killed by a body hit
- **THEN** 100 points are awarded

#### Scenario: Head kill in the far lane

- **WHEN** a normal boar in the far lane is killed by a head hit
- **THEN** 400 points are awarded

#### Scenario: Boar king survives the first body hit

- **GIVEN** an unhurt boar king
- **WHEN** it takes a body hit
- **THEN** it stays alive
- **AND** a second body hit kills it

#### Scenario: Boar king is worth triple

- **WHEN** a boar king in the near lane is killed by a head hit
- **THEN** 600 points are awarded

### Requirement: Weapon

The system SHALL give the rifle a 5-round magazine, a delay between shots and a timed reload during which it cannot fire.

#### Scenario: Firing uses a round

- **GIVEN** a full magazine
- **WHEN** the player fires
- **THEN** 4 rounds remain

#### Scenario: Cannot fire during the bolt delay

- **GIVEN** the player has just fired
- **WHEN** the player fires again before the delay has passed
- **THEN** no shot is fired

#### Scenario: Empty magazine

- **GIVEN** an empty magazine
- **WHEN** the player fires
- **THEN** no shot is fired
- **AND** a reload starts

#### Scenario: Reload completes

- **GIVEN** a reload in progress
- **WHEN** the reload time has passed
- **THEN** the magazine holds 5 rounds

### Requirement: Boar Behaviour

The system SHALL move boars along their lane, let them stop to graze, make boars near a missed shot flee away from it, and remove boars that leave the world.

#### Scenario: Walking

- **GIVEN** a walking boar facing right
- **WHEN** time passes
- **THEN** it moves right at its speed

#### Scenario: Grazing

- **GIVEN** a walking boar whose walk timer has run out
- **WHEN** time passes
- **THEN** it stops to graze and does not move

#### Scenario: Missed shot scares nearby boars

- **GIVEN** a boar near a missed shot and another far from it
- **WHEN** the miss is registered
- **THEN** the near boar flees away from the shot faster than it walks
- **AND** the far boar is unaffected

#### Scenario: Leaving the world

- **WHEN** a boar moves past the edge of the world
- **THEN** it is marked as gone

### Requirement: Levels

The system SHALL give each level a kill target and a time limit, SHALL end the level as won when the target is reached and as lost when time runs out, and SHALL make later levels harder.

#### Scenario: Level won

- **GIVEN** a level needing 5 kills with 4 made
- **WHEN** another boar is killed
- **THEN** the level is won
- **AND** a bonus is added for the time left

#### Scenario: Level lost

- **GIVEN** a level in progress below its kill target
- **WHEN** the time limit is reached
- **THEN** the level is lost

#### Scenario: Difficulty rises

- **WHEN** level 3 is compared with level 1
- **THEN** level 3 needs more kills and has faster boars
- **AND** boar kings appear only from level 2

### Requirement: Best Score

The system SHALL keep the highest score in the browser's local storage and show it on the title screen.

#### Scenario: New best score

- **GIVEN** a stored best score of 500
- **WHEN** a run ends with 800
- **THEN** the stored best score becomes 800

#### Scenario: Lower score does not replace it

- **GIVEN** a stored best score of 500
- **WHEN** a run ends with 300
- **THEN** the stored best score stays 500
