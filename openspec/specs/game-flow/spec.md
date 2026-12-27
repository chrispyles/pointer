# game-flow Specification

## Purpose

Defines how a session moves from setup to game to final summary, and how players start again.

## Requirements

### Requirement: Confirm before ending a game
The system SHALL keep an End Game button visible throughout the game and SHALL ask for confirmation before ending it.

#### Scenario: Confirm
- **WHEN** the user taps End Game and confirms
- **THEN** the summary screen opens

#### Scenario: Cancel
- **WHEN** the user taps End Game and cancels
- **THEN** the game continues with scores unchanged

### Requirement: Rank final scores
The system SHALL list players on the summary screen by total, highest first, with their rank and score. The first-ranked player SHALL be highlighted as the winner.

#### Scenario: Ranked summary
- **WHEN** a game ends with Alice on 20 and Bob on 35
- **THEN** Bob is ranked 1 and marked as the winner, and Alice is ranked 2

### Requirement: Play again with the same players
The system SHALL offer Play Again on the summary screen, which starts a new game with the same players and every score at 0.

#### Scenario: Play again
- **WHEN** the user taps Play Again
- **THEN** the game screen opens with the same players, each on 0

### Requirement: Start a new game
The system SHALL offer New Game on the summary screen, which clears all players and scores.

#### Scenario: New game
- **WHEN** the user taps New Game
- **THEN** the setup screen opens with an empty player list
