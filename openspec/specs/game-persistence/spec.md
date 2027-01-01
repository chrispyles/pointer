# game-persistence Specification

## Purpose

Keeps a game safe on the device when the page is refreshed or the browser closes the tab.

## Requirements

### Requirement: Save the game automatically
The system SHALL save players and their order, scores, history, the scoring rule and the current screen on the device after every change, without user action.

#### Scenario: Refresh during a game
- **WHEN** the page is refreshed during a game and the user chooses to resume
- **THEN** the same players, scores and history are shown

#### Scenario: Refresh when the lowest score wins
- **WHEN** the page is refreshed during a game in which the lowest score wins and the user chooses to resume
- **THEN** the lowest score still wins

#### Scenario: Refresh after switching the rule
- **WHEN** the user switches the rule during a game or on the summary screen, and the page is refreshed and resumed
- **THEN** the switched rule still applies

#### Scenario: Refresh after reordering
- **WHEN** the user reorders players during a game, and the page is refreshed and resumed
- **THEN** the players are in the new order

### Requirement: Offer to resume a saved game
The system SHALL ask whether to resume or start fresh when it loads with a saved game that is in progress or on the summary screen. The prompt SHALL state the number of players.

#### Scenario: Resume
- **WHEN** the user chooses Resume
- **THEN** the saved game continues where it left off

#### Scenario: Start fresh
- **WHEN** the user chooses Start fresh
- **THEN** the saved game is cleared and an empty setup screen opens

#### Scenario: No game started
- **WHEN** the app loads and no game had been started
- **THEN** the setup screen opens without a prompt

### Requirement: Recover from unreadable saved data
The system SHALL open an empty setup screen when the saved data cannot be read.

#### Scenario: Corrupted data
- **WHEN** the saved data is not valid
- **THEN** the setup screen opens with no players and no error

### Requirement: Keep the saved game when the prompt is dismissed
The system SHALL resume the saved game when the resume prompt is dismissed without choosing a button. Only choosing Start fresh SHALL delete the saved game.

#### Scenario: Tap outside the prompt
- **WHEN** the resume prompt is open and the user taps the backdrop
- **THEN** the prompt closes and the saved game continues with its scores and history

#### Scenario: Press Escape
- **WHEN** the resume prompt is open and the user presses Escape
- **THEN** the prompt closes and the saved game continues with its scores and history

### Requirement: Load games saved by earlier versions
The system SHALL load a saved game that has no scoring rule, with its players, scores and history intact, and treat the highest score as winning.

#### Scenario: Update during a game
- **WHEN** the app updates while a game saved by an earlier version is in progress and the user resumes it
- **THEN** the game continues unchanged, with the highest score winning
