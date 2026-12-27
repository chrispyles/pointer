# web-hosting Specification

## Purpose

Makes Pointer available at a public address and keeps players on a tested, current version.

## Requirements

### Requirement: Serve the app at a public address
The system SHALL be available over HTTPS at `https://chrispyles.io/pointer/` without signing in.

#### Scenario: Open the address
- **WHEN** someone opens the address on a phone
- **THEN** the setup screen loads with its styles and icons

#### Scenario: Install from the address
- **WHEN** someone installs the app from the address and opens it from the home screen
- **THEN** it opens Pointer, not another page on the same domain

### Requirement: Publish only checked versions
The system SHALL publish a version only from the `main` branch, and only after its lint, formatting, test and build checks pass.

#### Scenario: Checks pass on main
- **WHEN** a change reaches `main` and every check passes
- **THEN** that version is published without manual steps

#### Scenario: A check fails on main
- **WHEN** a change reaches `main` and a check fails
- **THEN** the previously published version stays available

#### Scenario: Pull request
- **WHEN** a pull request is opened or updated
- **THEN** its checks run and nothing is published

### Requirement: Update players without losing games
After a new version is published, the system SHALL download it the next time the app is open online for at least 10 seconds, and SHALL run it from the following opening. Any saved game SHALL be kept.

#### Scenario: New version during a saved game
- **WHEN** a new version is published and a player with a saved game opens the app online for at least 10 seconds, closes it and opens it again
- **THEN** the new version is running and the saved game can be resumed
