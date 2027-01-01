# game-flow Specification Delta

## MODIFIED Requirements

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
