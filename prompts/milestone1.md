# Milestone 1 — Playable Core

## Goal

Implement a working game loop from setup → game → summary, usable in a real card game session. State is held in memory only (no persistence). All components are hand-built; no UI component library.

---

## Context

**Pointer** is a mobile-first PWA for tracking scores in card games (Hearts, Spades, Poker, etc.). It is fully client-side with no backend.

**Tech stack:**
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS v4 (utility-first styling)
- React `useReducer` + Context API (state management)
- ESLint + Prettier (linting/formatting)
- No UI component library

**Design constraints:**
- Mobile-first; minimum 375px viewport, single-column layout
- All interactive elements: minimum 48×48px touch target
- System font stack only (`-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`)
- Base font size 16px (prevents iOS zoom on inputs)
- Minimum 4.5:1 contrast ratio for all text
- Dark mode via `prefers-color-scheme`; the game screen defaults to dark
- Destructive actions require a confirmation bottom sheet before executing

---

## Screens

### 1. Setup Screen

- Text input to enter a player name + "Add" button (or press Enter)
- Added players appear as a list below the input; each has a remove (×) button
- Constraints: minimum 2 players, maximum 10 players, no empty names, no duplicate names
- "Start Game" button — disabled (and shows inline validation message) until constraints pass
- Score increment selector: choose from [1, 5, 10, 25, 50, 100]; default 1 (can be added as a simple segmented control or select)

### 2. Game Screen

- Vertically stacked player cards, scrollable
- Each player card shows:
  - Player name
  - Current total score (large, prominent)
  - − and + stepper buttons on either side of the score
  - Steppers use the configured increment
- Leader's card is subtly highlighted (e.g. accent border/background)
- Bottom action bar (always visible, anchored to bottom):
  - "End Game" button — triggers a confirmation bottom sheet before proceeding
- Score history is not required in this milestone

### 3. Summary Screen

- Heading: "Game Over" (or similar)
- Players listed by rank (1st, 2nd, …), sorted by score descending
- Winner (1st place) is visually highlighted
- Two action buttons:
  - "Play Again" — resets scores, returns to game screen with the same players
  - "New Game" — clears all state and returns to setup screen

---

## State

Navigation between screens is driven by a `phase` field in state — **no router**.

### Types (`src/state/types.ts`)

```typescript
export type GamePhase = 'setup' | 'game' | 'summary';

export interface Player {
  id: string;   // stable UUID or nanoid
  name: string;
}

export interface GameState {
  phase: GamePhase;
  players: Player[];
  scores: Record<string, number>;   // playerId → total score
  increment: number;                // score step value, default 1
}
```

### Initial State

```typescript
export const initialState: GameState = {
  phase: 'setup',
  players: [],
  scores: {},
  increment: 1,
};
```

### Reducer Actions (`src/state/gameReducer.ts`)

| Action type | Payload | Description |
|---|---|---|
| `ADD_PLAYER` | `{ name: string }` | Append player with generated id; add `scores[id] = 0` |
| `REMOVE_PLAYER` | `{ id: string }` | Remove from `players` and `scores` |
| `SET_INCREMENT` | `{ increment: number }` | Update step value |
| `START_GAME` | — | Set `phase = 'game'` |
| `UPDATE_SCORE` | `{ id: string; delta: number }` | Add delta (can be negative) to `scores[id]` |
| `END_GAME` | — | Set `phase = 'summary'` |
| `PLAY_AGAIN` | — | Reset `scores` to all 0, `phase = 'game'` |
| `NEW_GAME` | — | Return to `initialState` |

### Context (`src/state/GameContext.tsx`)

Provide `state` and `dispatch` via a `GameContext`. Export a `useGame()` hook that throws if used outside the provider.

---

## File Structure

```
src/
  state/
    types.ts
    gameReducer.ts
    GameContext.tsx
  components/
    setup/
      SetupScreen.tsx
    game/
      GameScreen.tsx
      PlayerCard.tsx
    summary/
      SummaryScreen.tsx
    shared/
      ConfirmSheet.tsx       # reusable confirmation bottom sheet
  App.tsx                    # renders the correct screen based on state.phase
  main.tsx
  index.css                  # Tailwind CSS entry point
```

---

## Confirmation Bottom Sheet (`ConfirmSheet`)

Reusable modal anchored to the bottom of the screen. Props:

```typescript
interface ConfirmSheetProps {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel: string;
  cancelLabel?: string;       // default "Cancel"
  onConfirm: () => void;
  onCancel: () => void;
  destructive?: boolean;      // styles confirm button in red if true
}
```

Behavior:
- Renders a semi-transparent backdrop over the full screen
- Sheet slides up from the bottom
- Trap focus inside the sheet while open
- Close on backdrop tap or "Cancel"

---

## Scaffolding Steps

1. `npm create vite@latest . -- --template react-ts` (inside the repo root)
2. Install Tailwind CSS v4 and its Vite plugin (`@tailwindcss/vite`)
3. Configure `vite.config.ts` to include the Tailwind plugin
4. Add `@import "tailwindcss"` to `src/index.css`
5. Install and configure ESLint (with `@typescript-eslint` and `eslint-plugin-react-hooks`) and Prettier
6. Delete Vite boilerplate (`App.css`, `assets/react.svg`, contents of `App.tsx`)
7. Set the `<meta name="viewport">` to `width=device-width, initial-scale=1` in `index.html`

---

## Todo List

### Scaffolding
- [ ] Run Vite scaffold command and install dependencies
- [ ] Install and configure Tailwind CSS v4 with `@tailwindcss/vite`
- [ ] Install and configure ESLint + Prettier; add lint/format scripts to `package.json`
- [ ] Clear Vite boilerplate; set up `index.html` viewport meta tag
- [ ] Verify `npm run dev` starts without errors

### State Layer
- [ ] Create `src/state/types.ts` with `GamePhase`, `Player`, and `GameState` types
- [ ] Create `src/state/gameReducer.ts` implementing all actions listed above
- [ ] Create `src/state/GameContext.tsx` with provider and `useGame()` hook
- [ ] Wrap `<App>` in `GameProvider` in `src/main.tsx`

### Shared Components
- [ ] Build `ConfirmSheet` component with backdrop, slide-up animation, and focus trap
- [ ] Verify `ConfirmSheet` closes on backdrop tap and "Cancel" button

### Setup Screen
- [ ] Build `SetupScreen` with player name input and "Add" button
- [ ] Render added players as a list with individual remove (×) buttons
- [ ] Implement validation: 2+ players, non-empty names, no duplicates
- [ ] Show inline validation message when "Start Game" is disabled
- [ ] Add score increment selector (values: 1, 5, 10, 25, 50, 100; default 1)
- [ ] Dispatch `SET_INCREMENT` and `START_GAME` on form submit

### Game Screen
- [ ] Build `GameScreen` layout with scrollable player list and bottom action bar
- [ ] Build `PlayerCard` with name, score, and +/− stepper buttons
- [ ] Dispatch `UPDATE_SCORE` on stepper taps using the configured increment
- [ ] Highlight the leader's card (highest score)
- [ ] Wire "End Game" button to open `ConfirmSheet`; dispatch `END_GAME` on confirm

### Summary Screen
- [ ] Build `SummaryScreen` with players ranked by score descending
- [ ] Highlight the 1st-place player
- [ ] Wire "Play Again" button → `PLAY_AGAIN` dispatch
- [ ] Wire "New Game" button → `NEW_GAME` dispatch

### App Shell
- [ ] In `App.tsx`, render `SetupScreen`, `GameScreen`, or `SummaryScreen` based on `state.phase`

### Polish
- [ ] Ensure all interactive elements meet 48×48px minimum touch target
- [ ] Verify layout is usable on a 375px viewport in browser DevTools
- [ ] Check contrast ratios on all text elements
- [ ] Pass `npm run lint` with no errors
