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
The system SHALL list players on the summary screen by total, with their rank and score: highest first, or lowest first when the lowest score wins. Players with equal totals SHALL share a rank, and the ranks they take up SHALL be skipped after them. Every player ranked 1 SHALL be highlighted as a winner. Players who share a rank SHALL be listed in the current player order.

#### Scenario: Ranked summary
- **WHEN** the highest score wins and a game ends with Alice on 20 and Bob on 35
- **THEN** Bob is ranked 1 and marked as the winner, and Alice is ranked 2

#### Scenario: Lowest score wins
- **WHEN** the lowest score wins and a game ends with Alice on 20 and Bob on 35
- **THEN** Alice is ranked 1 and marked as the winner, and Bob is ranked 2

#### Scenario: Same winner as the leader
- **WHEN** a game ends after at least one score was entered
- **THEN** the winners are the players who were highlighted as leaders

#### Scenario: Tied winners
- **WHEN** the highest score wins and a game ends with Alice on 35, Bob on 35 and Carol on 20
- **THEN** Alice and Bob are both ranked 1 and marked as winners, and Carol is ranked 3

#### Scenario: Tie below first place
- **WHEN** the highest score wins and a game ends with Alice on 35, Bob on 20 and Carol on 20
- **THEN** only Alice is marked as the winner, and Bob and Carol are both ranked 2

#### Scenario: Everyone tied
- **WHEN** a game ends with every player on the same total
- **THEN** every player is ranked 1 and marked as a winner

### Requirement: Play again with the same players
The system SHALL offer Play Again on the summary screen, which starts a new game with the same players, player order and scoring rule and every score at 0.

#### Scenario: Play again
- **WHEN** the user taps Play Again
- **THEN** the game screen opens with the same players in the same order, each on 0

#### Scenario: Play again when the lowest score wins
- **WHEN** the user taps Play Again after a game in which the lowest score wins
- **THEN** the lowest score wins the new game too

### Requirement: Start a new game
The system SHALL offer New Game on the summary screen, which clears all players and scores and returns to the highest score winning.

#### Scenario: New game
- **WHEN** the user taps New Game
- **THEN** the setup screen opens with an empty player list and the "Lowest score wins" switch off

### Requirement: Show and switch the scoring rule on the summary
The summary screen SHALL always show "Highest score wins" or "Lowest score wins", whichever applies, as a button that opens a sheet offering to switch to the other rule. Switching SHALL update the ranking and winner at once and SHALL NOT change any score. Cancelling or dismissing the sheet SHALL keep the current rule.

#### Scenario: Correct the winner
- **WHEN** the summary shows Bob winning with 35 over Alice with 20, and the user taps the rule and confirms the switch
- **THEN** the screen shows "Lowest score wins", Alice is ranked 1 and marked as the winner, and both totals stay the same

#### Scenario: Cancel
- **WHEN** the sheet is open and the user taps Cancel, taps the backdrop or presses Escape
- **THEN** the sheet closes and the ranking stays the same

#### Scenario: Play again after switching
- **WHEN** the user switches the rule on the summary screen and taps Play Again
- **THEN** the new game uses the switched rule
