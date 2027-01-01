# scoreboard Specification Delta

## MODIFIED Requirements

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
