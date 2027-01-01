# score-history Specification

## Purpose

Lets players review every score change in the current game and reverse mistakes.

## Requirements

### Requirement: Undo the latest score change
The system SHALL let the user reverse the most recent score change, and repeat this back to the start of the game. Undo SHALL be disabled when there is nothing to reverse.

#### Scenario: Undo one change
- **WHEN** Alice's last change was +13 and the user taps Undo
- **THEN** Alice's total falls by 13 and the change leaves the history

#### Scenario: Nothing to undo
- **WHEN** no scores have been entered
- **THEN** Undo is disabled

### Requirement: Confirm what was undone
The system SHALL show a message for about 2 seconds after an undo, naming the player and the reversed score.

#### Scenario: Undo message
- **WHEN** the user undoes +13 for Alice
- **THEN** "Undone: +13 for Alice" appears and then disappears

### Requirement: Review score history
The system SHALL provide a history sheet during a game that lists every score change, most recent first. Each entry SHALL show the player, the signed change and that player's total after it.

#### Scenario: View entries
- **WHEN** Alice scored +13 and then +7, and the user opens History
- **THEN** the first entry shows Alice, +7 and 20, and the second shows Alice, +13 and 13

#### Scenario: No entries
- **WHEN** no scores have been entered and the user opens History
- **THEN** the sheet says no scores have been recorded

### Requirement: Clear history for each game
The system SHALL start every game with an empty history.

#### Scenario: Play again
- **WHEN** the user taps Play Again
- **THEN** the history is empty and Undo is disabled

### Requirement: Keep the undo message clear of controls
The system SHALL show the undo message without covering any player card or any button in the game screen's action bar. The message MAY cover the scoring rule button in the header until it disappears.

#### Scenario: Undo again while the message is visible
- **WHEN** an undo message is visible
- **THEN** Undo, History and End Game are fully visible and can be tapped

#### Scenario: Undo in a full game
- **WHEN** a 10-player game is shown and the user undoes a score
- **THEN** all 10 totals stay visible while the message is shown

#### Scenario: Message over the scoring rule
- **WHEN** an undo message covers the scoring rule button
- **THEN** the button is visible and can be tapped again once the message disappears
