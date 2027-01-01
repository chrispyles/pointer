# player-setup Specification Delta

## ADDED Requirements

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
