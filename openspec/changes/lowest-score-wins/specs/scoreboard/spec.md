# scoreboard Specification Delta

## MODIFIED Requirements

### Requirement: Highlight the leader
The system SHALL highlight the card of the player with the winning total: the highest, or the lowest when the lowest score wins. When players tie for the winning total, the one listed first SHALL be highlighted.

#### Scenario: Lead changes
- **WHEN** the highest score wins and Bob's total rises above Alice's
- **THEN** the highlight moves from Alice's card to Bob's

#### Scenario: Lead changes when the lowest score wins
- **WHEN** the lowest score wins, Alice leads, and her total rises above Bob's
- **THEN** the highlight moves from Alice's card to Bob's

#### Scenario: Negative total when the lowest score wins
- **WHEN** the lowest score wins, Alice is on 0 and Bob is on -5
- **THEN** Bob's card is highlighted

#### Scenario: Tied totals
- **WHEN** Alice and Bob share the winning total and Alice is listed first
- **THEN** only Alice's card is highlighted

## ADDED Requirements

### Requirement: Show the scoring rule during a game
The game screen SHALL always show "Highest score wins" or "Lowest score wins", whichever applies, except while the undo message briefly covers it.

#### Scenario: Either rule
- **WHEN** a game is in progress
- **THEN** the game screen shows the rule that applies, and every total still fits on one screen

### Requirement: Switch the scoring rule during a game
The scoring rule shown on the game screen SHALL be a button that opens a sheet offering to switch to the other rule. Switching SHALL update the leader at once and SHALL NOT change any score or the history. Cancelling or dismissing the sheet SHALL keep the current rule.

#### Scenario: Switch to the lowest score
- **WHEN** the highest score wins, Alice is on 20 and Bob is on 5, and the user taps the rule and confirms the switch
- **THEN** the screen shows "Lowest score wins", the highlight moves from Alice's card to Bob's, and both totals and the history stay the same

#### Scenario: Switch back
- **WHEN** the lowest score wins and the user taps the rule and confirms the switch
- **THEN** the highest score wins again

#### Scenario: Cancel
- **WHEN** the sheet is open and the user taps Cancel, taps the backdrop or presses Escape
- **THEN** the sheet closes and the rule and leader stay the same

#### Scenario: Undo after switching
- **WHEN** the user switches the rule and then taps Undo
- **THEN** the latest score change is reversed and the rule stays as switched
