# scoreboard Specification

## Purpose

Shows every player's running total during a game so the table can see the standings at a glance.

## Requirements

### Requirement: Show every player's total
The system SHALL show one card per player with their name and current total, in the current player order. Players SHALL be in the order they were added until the user reorders them. The list SHALL scroll when it does not fit on screen.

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
The system SHALL highlight the card of the player with the winning total: the highest, or the lowest when the lowest score wins. When players tie for the winning total, every one of them SHALL be highlighted. No card SHALL be highlighted while no scores have been entered.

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
- **WHEN** Alice and Bob share the winning total and Carol does not
- **THEN** Alice's and Bob's cards are both highlighted and marked as leading, and Carol's is not

#### Scenario: Start of a game
- **WHEN** no scores have been entered, or every score has been undone
- **THEN** no card is highlighted

#### Scenario: Reorder players
- **WHEN** the user reorders players
- **THEN** the same players are highlighted as before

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
