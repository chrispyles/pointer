# Spec Delta

## MODIFIED Requirements

### Requirement: Keep the undo message clear of controls
The system SHALL show the undo message without covering any player card or any button in the game screen's action bar.

#### Scenario: Undo again while the message is visible
- **WHEN** an undo message is visible
- **THEN** Undo, History and End Game are fully visible and can be tapped

#### Scenario: Undo in a full game
- **WHEN** a 10-player game is shown and the user undoes a score
- **THEN** all 10 totals stay visible while the message is shown
