# Proposal

## Why

Migrating the old plans to OpenSpec showed that the app does not fully meet its specs. The most serious problem loses data: an accidental tap outside the "Resume game?" prompt deletes the saved game.

## What Changes

- Dismissing the resume prompt with the backdrop or Escape resumes the game. Only the "Start fresh" button deletes it.
- The undo message appears above the action bar instead of over its buttons.
- The Undo, History and close-history buttons grow from 40px to at least 48px.
- Text below 4.5:1 contrast gets darker or lighter colours. Disabled controls are explicitly exempt, as in WCAG.
- Closing the score sheet returns focus to the player card.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `game-persistence`: dismissing the resume prompt keeps the saved game
- `mobile-interface`: dismissing a sheet never deletes data, and disabled controls are exempt from the contrast rule
- `score-history`: the undo message must not cover controls

## Impact

- `src/App.tsx`, plus a new `src/App.test.tsx`
- `src/components/shared/`: `ConfirmSheet`, `ScoreInputSheet`, `Toast`
- `src/components/game/`: `GameScreen`, `PlayerCard`, `HistorySheet`
- `src/components/setup/SetupScreen.tsx` and `src/components/summary/SummaryScreen.tsx`: colours only
- No changes to saved data, the reducer or dependencies
