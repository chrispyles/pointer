# player-setup Specification

## Purpose

Lets the person keeping score build a valid list of named players before a game starts.

## Requirements

### Requirement: Add players by name
The system SHALL let the user add a player by typing a name and pressing Add or the Enter key. Whitespace around the name SHALL be ignored.

#### Scenario: Add with the button
- **WHEN** the user types "Alice" and taps Add
- **THEN** Alice appears in the player list and the input is cleared

#### Scenario: Add with the keyboard
- **WHEN** the user types "Alice" and presses Enter
- **THEN** Alice appears in the player list

### Requirement: Reject invalid player names
The system SHALL reject empty names and names already in the list, ignoring letter case, and SHALL show an inline message explaining why.

#### Scenario: Empty name
- **WHEN** the user taps Add with an empty or whitespace-only name
- **THEN** no player is added and a message says the name cannot be empty

#### Scenario: Duplicate name
- **WHEN** Alice is in the list and the user adds "alice"
- **THEN** no player is added and a message says the name is taken

### Requirement: Limit the number of players
The system SHALL allow at most 10 players in a game.

#### Scenario: Eleventh player
- **WHEN** 10 players are listed and the user adds another
- **THEN** no player is added and a message states the maximum

### Requirement: Remove players
The system SHALL let the user remove any listed player before the game starts.

#### Scenario: Remove one player
- **WHEN** the user taps the remove button beside a player
- **THEN** that player leaves the list and the others remain

### Requirement: Require two players to start
The system SHALL keep Start Game disabled, with a visible explanation, until at least 2 players are listed.

#### Scenario: Too few players
- **WHEN** fewer than 2 players are listed
- **THEN** Start Game is disabled and a message asks for at least 2 players

#### Scenario: Enough players
- **WHEN** 2 or more players are listed and the user taps Start Game
- **THEN** the game screen opens with every player on 0

### Requirement: Choose whether the lowest score wins
The setup screen SHALL offer a "Lowest score wins" switch that is off by default. The highest score SHALL win when it is off, and the lowest when it is on.

#### Scenario: Default
- **WHEN** the setup screen opens for a new game
- **THEN** the switch is off

#### Scenario: Turn it on
- **WHEN** the user turns the switch on and starts a game
- **THEN** the game starts with the lowest score winning

#### Scenario: Change the player list
- **WHEN** the switch is on and the user adds or removes a player
- **THEN** the switch stays on

#### Scenario: Screen reader
- **WHEN** a screen reader reaches the switch
- **THEN** it announces "Lowest score wins" and whether it is on or off
