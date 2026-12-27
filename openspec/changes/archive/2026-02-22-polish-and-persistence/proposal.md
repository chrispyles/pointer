# Proposal

> Migrated from `prompts/milestone2.md`. The work was already implemented when this record was written, apart from the unchecked items in tasks.md.

## Why

The app has to survive a real card game session. A refresh currently loses the game, mistakes cannot be undone, and there is no way to review earlier rounds.

## What Changes

- Undo the most recent score change, with a toast confirming what was reverted.
- A history sheet listing every score change with running totals.
- Games are saved on the device, with a prompt to resume or start fresh.
- Sheets slide up when opened, and totals flash when they change.
- An audit of dark mode and contrast on every screen.

The configurable increment and long-press from the original plan are dropped because the numpad replaced the steppers. The leader highlight already exists.

## Capabilities

### New Capabilities
- `score-history`: recording, reviewing and undoing score changes
- `game-persistence`: saving a game on the device and resuming it

### Modified Capabilities
- `scoreboard`: totals give visual feedback when they change
- `mobile-interface`: bottom sheets animate in

## Impact

- `src/state/`: `history` field, `UNDO_SCORE` action, loading and saving in `GameContext`
- `src/App.tsx`: resume prompt
- `src/components/game/`: action bar, `PlayerCard` flash, new `HistorySheet`
- `src/components/shared/`: new `Toast`, sheet animations
- `src/index.css`: keyframes
- No new screens or dependencies
