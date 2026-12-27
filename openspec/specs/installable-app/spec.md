# installable-app Specification

## Purpose

Lets players install Pointer on a device like a native app and keep scoring without a connection.

## Requirements

### Requirement: Install to the home screen
The system SHALL provide the name, icons and display settings a browser needs to install it as a standalone app.

#### Scenario: Launch the installed app
- **WHEN** the user installs Pointer and opens it from the home screen
- **THEN** it opens with the Pointer name and icon, without browser controls

### Requirement: Work offline
The system SHALL load and stay fully usable without a network connection after it has been loaded online once.

#### Scenario: Open without a connection
- **WHEN** the user has opened Pointer before and opens it again while offline
- **THEN** the app loads and a game can be set up, scored and finished
