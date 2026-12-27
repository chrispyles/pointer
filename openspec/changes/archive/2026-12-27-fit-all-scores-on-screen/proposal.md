# Proposal

## Why

With more than a few players, the game screen has to be scrolled to compare scores. Everyone at the table should be able to see every score at once, even in a full 10-player game.

## What Changes

- Games with 5–10 players show their cards in two columns, so 10 players form a 2×5 grid.
- Games with 2–4 players keep one column of full-width cards.
- Cards grow or shrink to fill the space between the header and the action bar.
- In two columns, the "tap to score" hint is dropped and the leader is marked with a star beside the name instead of a "Leader" label.
- Long names are shortened on cards. The score sheet and history still show them in full.
- The undo message moves from above the action bar to the header, because it would otherwise cover the bottom row of scores.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `scoreboard`: every total is visible without scrolling on a phone held upright, and long names are shortened
- `score-history`: the undo message must not cover scores either

## Impact

- `src/components/game/GameScreen.tsx`: screen layout, grid and message position
- `src/components/game/PlayerCard.tsx`: compact version
- `src/components/shared/Toast.tsx`: positioning
- No changes to game state, saved games or dependencies
