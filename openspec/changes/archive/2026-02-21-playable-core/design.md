# Design

## Context

Greenfield, fully client-side app aimed at phones (375px minimum width). See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- One predictable source of truth for game state
- A small bundle, with every component built by hand

**Non-Goals:**
- Persistence, score history and undo
- A router

## Decisions

### Navigation is state, not routes
`GameState.phase` is `'setup' | 'game' | 'summary'`, and `App.tsx` renders the matching screen. Three linear screens do not justify a router.

### `useReducer` with Context
`GameContext` provides `state` and `dispatch`. `useGame()` throws outside the provider. This covers the need without an external state library.

```typescript
interface Player { id: string; name: string }   // id is a stable UUID
interface GameState {
  phase: GamePhase;
  players: Player[];
  scores: Record<string, number>;   // playerId → total
  increment: number;                // default 1
}
```

| Action | Payload | Effect |
|---|---|---|
| `ADD_PLAYER` | `{ name }` | Append a player with a generated id and a score of 0 |
| `REMOVE_PLAYER` | `{ id }` | Remove from `players` and `scores` |
| `SET_INCREMENT` | `{ increment }` | Update the step value |
| `START_GAME` | — | `phase = 'game'` |
| `UPDATE_SCORE` | `{ id, delta }` | Add the delta, which can be negative |
| `END_GAME` | — | `phase = 'summary'` |
| `PLAY_AGAIN` | — | Reset scores to 0, `phase = 'game'` |
| `NEW_GAME` | — | Return to `initialState` |

### One reusable `ConfirmSheet`
Destructive actions share a bottom sheet with a backdrop, slide-up entrance and focus trap. Props: `open`, `title`, `description?`, `confirmLabel`, `cancelLabel?` (default "Cancel"), `onConfirm`, `onCancel`, `destructive?` (red confirm button).

### Styling baseline
System fonts only, so there is no font download. The base size is 16px, which stops iOS zooming into inputs. Dark mode follows `prefers-color-scheme`, and the game screen is dark by default.

## Risks / Trade-offs

- [A refresh loses the game] → Accepted here; addressed by `polish-and-persistence`.
- [Fixed increments need many taps for large scores] → Replaced by `signed-delta-numpad`.
