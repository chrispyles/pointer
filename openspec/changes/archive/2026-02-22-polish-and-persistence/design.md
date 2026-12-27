# Design

## Context

State lives in one reducer behind Context, and sheets unmount when closed. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- One data source for both undo and the history sheet
- Persistence without changing how components use state

**Non-Goals:**
- Redo or an undo tree
- Exit animations
- Syncing between devices

## Decisions

### A flat, append-only history
`GameState.history` is `Array<{ playerId: string; delta: number }>`. Undo pops the last entry, and the sheet derives running totals by walking the array forward. Storing totals in each entry was unnecessary because they can be computed.

| Action | Change |
|---|---|
| `UPDATE_SCORE` | Also append `{ playerId, delta }` |
| `UNDO_SCORE` | New: pop the last entry and subtract its delta; no-op when empty |
| `REMOVE_PLAYER` | Also drop that player's entries |
| `PLAY_AGAIN` | Also clear history |
| `NEW_GAME` | Unchanged; `initialState` has empty history |

### Persist inside `GameContext`
State is stored as JSON under `pointer-game-state`. A lazy `useReducer` initialiser loads it, and an effect saves it on every change. Unreadable JSON falls back to `initialState`. `NEW_GAME` needs no special handling because the next save overwrites the stored game.

### Resume prompt reuses `ConfirmSheet`
`App.tsx` opens it when the loaded phase is not `setup`. "Resume" is the confirm action, and "Start fresh" is the cancel action, which dispatches `NEW_GAME`.

### Entrance-only CSS animations
Sheets keep `if (!open) return null` and use a `slide-up` keyframe with a backdrop `fade-in`, both 0.25s. Keeping sheets mounted would allow exit animations, but adds hidden-state handling for little benefit.

### Restart the score flash through the DOM
The prompt proposed a `flashing` state with a 400ms timer. `PlayerCard` instead removes and re-adds `animate-score-flash` through a ref, so quick successive changes restart the animation without extra renders.

### Two-row action bar
Undo and History share a secondary row above a full-width End Game button.

### Toast is owned by `GameScreen`
`Toast` takes `{ message, visible }`. The undo handler shows it and hides it with a 2-second timeout.

## Risks / Trade-offs

- [Dismissing the resume prompt with the backdrop or Escape counts as "Start fresh"] → Known hazard: an accidental tap deletes the saved game.
- [Saved data is not checked against the current state shape] → A future change to `GameState` needs a version or migration step.
- [The focus trap now exists in three sheets] → Extract a shared hook if another sheet is added.
