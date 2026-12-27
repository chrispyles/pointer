# Spec Delta

## Purpose

Lets the person keeping score change a player's total during a game using touch alone.

## ADDED Requirements

### Requirement: Change scores with steppers
The system SHALL show − and + buttons on each player card that change that player's total by the chosen increment.

#### Scenario: Increase a score
- **WHEN** the increment is 5 and the user taps + on Alice's card
- **THEN** Alice's total rises by 5

#### Scenario: Decrease a score
- **WHEN** the increment is 5 and the user taps − on Alice's card
- **THEN** Alice's total falls by 5
