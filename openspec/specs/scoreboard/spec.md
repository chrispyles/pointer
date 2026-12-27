# scoreboard Specification

## Purpose

Shows every player's running total during a game so the table can see the standings at a glance.

## Requirements

### Requirement: Show every player's total
The system SHALL show one card per player with their name and current total, in the order they were added. The list SHALL scroll when it does not fit on screen.

#### Scenario: Game starts
- **WHEN** a game starts with Alice and Bob
- **THEN** a card for each is shown with a total of 0

### Requirement: Highlight the leader
The system SHALL highlight the card of the player with the highest total. When players tie for the highest total, the one listed first SHALL be highlighted.

#### Scenario: Lead changes
- **WHEN** Bob's total rises above Alice's
- **THEN** the highlight moves from Alice's card to Bob's

#### Scenario: Tied totals
- **WHEN** Alice and Bob share the highest total and Alice is listed first
- **THEN** only Alice's card is highlighted

### Requirement: Draw attention to changed totals
The system SHALL briefly animate a player's total whenever it changes.

#### Scenario: Score submitted
- **WHEN** a score is submitted for Alice
- **THEN** Alice's total flashes briefly and other totals do not
