# assets Specification

## Purpose

Lets the game use artwork dropped into `public/assets/` and stay fully playable with code-drawn placeholders when images are missing.

## Requirements

### Requirement: Optional Image Assets

The system SHALL use an image from `public/assets/` when a file with the expected name exists, and SHALL draw a placeholder in code when it does not, without requesting the missing file.

#### Scenario: Asset present

- **GIVEN** `public/assets/boar_walk_1.png` exists at build time
- **WHEN** the game loads
- **THEN** that image is used for the boar

#### Scenario: Asset missing

- **GIVEN** no image assets exist
- **WHEN** the game loads
- **THEN** the game is fully playable with placeholder art
- **AND** no request for a missing image is made

### Requirement: Walk Animation

The system SHALL animate a moving boar by cycling through its walk images while bobbing and rocking its body, SHALL use two walk images by default, and SHALL use up to eight when additional consecutively numbered walk images are provided.

#### Scenario: Default two-frame walk

- **GIVEN** no extra walk images exist
- **WHEN** a boar walks
- **THEN** it alternates between `boar_walk_1` and `boar_walk_2` and its body bobs with each step

#### Scenario: Extra walk frames

- **GIVEN** `boar_walk_3.png` and `boar_walk_4.png` also exist at build time
- **WHEN** a boar walks
- **THEN** its walk cycles through all four images in order

#### Scenario: Gap in numbering

- **GIVEN** `boar_walk_3.png` and `boar_walk_5.png` exist but `boar_walk_4.png` does not
- **WHEN** a boar walks
- **THEN** only frames 1 to 3 are used
