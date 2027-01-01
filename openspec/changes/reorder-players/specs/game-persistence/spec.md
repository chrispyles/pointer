# game-persistence Specification Delta

## MODIFIED Requirements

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
