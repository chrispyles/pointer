# Spec Delta

## ADDED Requirements

### Requirement: Keep the saved game when the prompt is dismissed
The system SHALL resume the saved game when the resume prompt is dismissed without choosing a button. Only choosing Start fresh SHALL delete the saved game.

#### Scenario: Tap outside the prompt
- **WHEN** the resume prompt is open and the user taps the backdrop
- **THEN** the prompt closes and the saved game continues with its scores and history

#### Scenario: Press Escape
- **WHEN** the resume prompt is open and the user presses Escape
- **THEN** the prompt closes and the saved game continues with its scores and history
