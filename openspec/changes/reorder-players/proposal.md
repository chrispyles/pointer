# Proposal

## Why

Players appear in the order they were added, and that order cannot be changed. If people sit differently from how they were typed in, or swap seats during a game, the only fix is to remove and re-add players, which is impossible once the game starts.

Order also decides ties today: the player added first is named the only leader or winner. That is arbitrary, and would become more so once the order can change.

## What Changes

- Each player on the setup screen gets a handle for dragging them to a new position.
- During a game, a Reorder button beside Undo and History opens a sheet that lists the players with the same handles.
- With a handle selected, the up and down arrow keys move the player, for anyone who cannot drag.
- Reordering never changes scores or history. The order is saved with the game, and Play Again keeps it.
- Players who tie for the winning total are all marked as winners, and all highlighted as leaders during the game. Tied players share a rank. Player order no longer affects who leads or wins.
- No leader is highlighted until the first score is entered, because everyone is level on 0.

## Capabilities

### New Capabilities
- `player-order`: changing the order of players on the setup screen and during a game

### Modified Capabilities
- `scoreboard`: cards follow the player order, which can now change, and tied leaders are all highlighted
- `game-flow`: tied players share a rank and can win together, and Play Again keeps the player order
- `game-persistence`: the player order is saved

## Impact

- `src/state/`: a new reducer action, and shared ranks in `rankPlayers`. The saved game format does not change
- `src/components/shared/`: a reorderable player list, and a hook for the focus handling that sheets repeat today
- `src/components/game/`: a new reorder sheet, a third button in `GameScreen`'s action bar, and `HistorySheet`
- `src/components/summary/SummaryScreen.tsx`, `src/components/setup/SetupScreen.tsx`, `README.md` and `CLAUDE.md`
- No new dependencies
