# scoreboard Specification

## Purpose

Shows every player's running total during a game so the table can see the standings at a glance.

## Requirements

### Requirement: Show every player's total
The system SHALL show one card per player with their name and current total, in the order they were added. The list SHALL scroll when it does not fit on screen.

#### Scenario: Game starts
- **WHEN** a game starts with Alice and Bob
- **THEN** a card for each is shown with a total of 0

#### Scenario: Two-column order
- **WHEN** a game has 5 or more players
- **THEN** cards are in two columns, ordered left to right and then down

#### Scenario: Screen too short
- **WHEN** the phone is held sideways and the cards do not fit
- **THEN** the list scrolls and every card can be reached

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

### Requirement: Fit every total on one screen
The system SHALL show every player's card in full, without scrolling, for any game of 2–10 players when the visible area is at least 375px wide and 550px high.

#### Scenario: Full game on a small phone
- **WHEN** a 10-player game is shown in a 375×550px visible area
- **THEN** all 10 names and totals are visible at once, above the action bar

#### Scenario: Large totals
- **WHEN** a player's total is −12345 in a 10-player game
- **THEN** the whole number is visible inside the card

### Requirement: Shorten long names on cards
The system SHALL shorten a name that does not fit on one line of its card, ending it with an ellipsis. The full name SHALL still be shown when entering that player's score.

#### Scenario: Long name
- **WHEN** a player's name is too long for their card
- **THEN** the card shows the start of the name followed by an ellipsis, and the total stays fully visible

#### Scenario: Enter a score for a long name
- **WHEN** the user taps that player's card
- **THEN** the score sheet shows the full name

### Requirement: Mark the leader without relying on colour
The leader's card SHALL carry a visible text label or symbol as well as its highlight colour, in every layout.

#### Scenario: Leader in a full game
- **WHEN** a 10-player game has a leader
- **THEN** that card shows a star beside the name as well as the highlight

### Requirement: Announce totals to screen readers
Each player's card SHALL be announced with the player's full name, their current total, whether they are the leader, and that activating it enters a score. The announcement SHALL include all text visible on the card, so that voice control can find it.

#### Scenario: Leading player
- **WHEN** Alice leads with 13 and a screen reader reaches her card
- **THEN** it announces her name, 13, that she is the leader, and that the card enters a score

#### Scenario: Total changes
- **WHEN** a score is submitted for Alice
- **THEN** her card is announced with the new total
