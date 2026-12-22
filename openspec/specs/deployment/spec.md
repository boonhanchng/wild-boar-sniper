# deployment Specification

## Purpose

Defines how the game is tested, built and published to GitHub Pages.

## Requirements

### Requirement: GitHub Pages Publishing

The system SHALL build to static files served under `/wild-boar-sniper/` and SHALL publish them to GitHub Pages from the `main` branch only after the tests pass.

#### Scenario: Push to main

- **WHEN** a commit lands on `main`
- **THEN** the workflow runs the tests, builds, and deploys the build to GitHub Pages

#### Scenario: Tests fail

- **WHEN** the tests fail in the workflow
- **THEN** nothing is deployed
