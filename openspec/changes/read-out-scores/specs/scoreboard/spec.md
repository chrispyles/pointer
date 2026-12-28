# scoreboard Specification Delta

## ADDED Requirements

### Requirement: Announce totals to screen readers
Each player's card SHALL be announced with the player's full name, their current total, whether they are the leader, and that activating it enters a score. The announcement SHALL include all text visible on the card, so that voice control can find it.

#### Scenario: Leading player
- **WHEN** Alice leads with 13 and a screen reader reaches her card
- **THEN** it announces her name, 13, that she is the leader, and that the card enters a score

#### Scenario: Total changes
- **WHEN** a score is submitted for Alice
- **THEN** her card is announced with the new total
