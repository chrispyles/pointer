# game-persistence Specification Delta

## MODIFIED Requirements

### Requirement: Save the game automatically
The system SHALL save players, scores, history, the scoring rule and the current screen on the device after every change, without user action.

#### Scenario: Refresh during a game
- **WHEN** the page is refreshed during a game and the user chooses to resume
- **THEN** the same players, scores and history are shown

#### Scenario: Refresh when the lowest score wins
- **WHEN** the page is refreshed during a game in which the lowest score wins and the user chooses to resume
- **THEN** the lowest score still wins

#### Scenario: Refresh after switching the rule
- **WHEN** the user switches the rule during a game or on the summary screen, and the page is refreshed and resumed
- **THEN** the switched rule still applies

## ADDED Requirements

### Requirement: Load games saved by earlier versions
The system SHALL load a saved game that has no scoring rule, with its players, scores and history intact, and treat the highest score as winning.

#### Scenario: Update during a game
- **WHEN** the app updates while a game saved by an earlier version is in progress and the user resumes it
- **THEN** the game continues unchanged, with the highest score winning
