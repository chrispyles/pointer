# player-order Specification Delta

## Purpose

Lets the person keeping score match the player order to how people are sitting, before a game starts and while it is being played.

## ADDED Requirements

### Requirement: Reorder players on the setup screen
The setup screen SHALL let the user change the order of the listed players when there are at least 2. The game SHALL start with that order.

#### Scenario: Move a player before the game
- **WHEN** the list is Alice, Bob, Carol, the user moves Carol to the top and starts the game
- **THEN** the cards are shown in the order Carol, Alice, Bob

#### Scenario: One player
- **WHEN** only one player is listed
- **THEN** no handle is shown

#### Scenario: Add a player after reordering
- **WHEN** the user reorders the list and then adds a player
- **THEN** the new player is last and the others keep their order

### Requirement: Reorder players during a game
The game screen SHALL show a Reorder button that opens a sheet listing every player in order. Each move SHALL apply at once and SHALL NOT change any score or the history.

#### Scenario: Move a player during a game
- **WHEN** Alice is on 20 and Bob is on 5, and the user moves Bob above Alice
- **THEN** Bob's card comes first, both totals stay the same, and the history is unchanged

#### Scenario: Close the sheet
- **WHEN** the user taps Done or the backdrop, or presses Escape
- **THEN** the sheet closes and completed moves are kept

#### Scenario: Undo after reordering
- **WHEN** the user reorders players and then taps Undo
- **THEN** the latest score change is reversed and the order stays as it is

### Requirement: Move a player by dragging
Each player in a reorderable list SHALL have a handle that moves them when dragged. While dragging, the list SHALL show where the player will land. Dragging SHALL work by touch and by mouse.

#### Scenario: Drag to a new position
- **WHEN** the user drags a player's handle to another position and lets go
- **THEN** the player stays there and the others keep their relative order

#### Scenario: Drag past the visible area
- **WHEN** the list does not fit on screen and the user drags a player to its top or bottom edge
- **THEN** the list scrolls so that every position can be reached

#### Scenario: Drag interrupted
- **WHEN** the device interrupts a drag before the user lets go
- **THEN** the order stays as it was before the drag

#### Scenario: Scroll the list
- **WHEN** the user swipes on the list away from the handles
- **THEN** it scrolls and no player moves

### Requirement: Move a player with the keyboard
When a handle has focus, the up and down arrow keys SHALL move its player one position. The handle SHALL keep focus, and the new position SHALL be announced to screen readers.

#### Scenario: Move down
- **WHEN** Alice's handle has focus in a list of Alice, Bob, Carol and the user presses the down arrow
- **THEN** the order is Bob, Alice, Carol, Alice's handle still has focus, and "Alice, 2 of 3" is announced

#### Scenario: Already at the end
- **WHEN** the first player's handle has focus and the user presses the up arrow
- **THEN** the order does not change
