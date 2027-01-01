# Proposal

## Why

In games such as Hearts, the lowest score wins. Pointer always treats the highest score as winning, so in those games it highlights the wrong leader and names the wrong winner.

## What Changes

- The setup screen gains a "Lowest score wins" switch, off by default.
- When the lowest score wins, the leader highlight during the game and the ranking and winner on the summary screen go to the lowest total.
- The game and summary screens always show "Highest score wins" or "Lowest score wins". This text is a button that opens a sheet for switching to the other rule.
- Switching changes who leads or wins, and never changes scores or history.
- Play Again keeps the current rule. New Game and Start fresh return to the highest score winning, as they clear everything else.
- The rule is saved with the game. Games saved before this change continue with the highest score winning.
- The undo message stays as it is, and may briefly cover the new button in the game header.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `player-setup`: choose whether the highest or lowest score wins
- `scoreboard`: the leader follows the rule, which is always shown and can be switched during a game
- `game-flow`: the ranking and winner follow the rule, which can be switched on the summary screen; Play Again and New Game define what happens to it
- `game-persistence`: the rule is saved, and older saved games still load
- `score-history`: the undo message may briefly cover the scoring rule button

## Impact

- `src/state/`: game state, reducer, saved game loading, and a new shared ranking helper
- `src/components/shared/`: a new scoring rule button, which reuses `ConfirmSheet`
- `src/components/setup/SetupScreen.tsx`, `src/components/game/GameScreen.tsx`, `src/components/summary/SummaryScreen.tsx`
- `README.md` and `CLAUDE.md`
- No new dependencies
