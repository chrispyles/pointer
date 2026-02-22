# Milestone 2 — Polish & Persistence

## Goal

Make the app feel production-ready for a real card game session: score history with undo, full `localStorage` persistence (with a resume prompt), bottom-sheet entrance animations, and a dark-mode audit. No new screens are added — all features layer onto the existing three-screen flow.

---

## Context

**Pointer** is a mobile-first PWA for tracking card game scores. The current state after Milestone 1 + Score Input milestone:

- Three screens (`setup → game → summary`) driven by `state.phase`
- `ScoreInputSheet` numpad replaces the old stepper buttons
- Leader highlight, dark game screen, and `ConfirmSheet` are complete
- No persistence (page refresh loses everything)
- No undo, no score history visibility

**What changed since the original M2 spec in CLAUDE.md:**
- "Configurable increment" and "long-press on stepper" are obsolete — removed by the numpad milestone
- Score history drawer and undo are now the primary polish items
- Leader highlight is already done — not repeated here

---

## Features

### F1 — Score History State

Add a flat, append-only log of every delta dispatched. This is the data source for both the undo feature and the history drawer.

**State change:**
```typescript
// New field in GameState
history: Array<{ playerId: string; delta: number }>
```

`UPDATE_SCORE` appends to history. `PLAY_AGAIN` clears history (new round = fresh slate). `NEW_GAME` returns to initialState (history implicitly empty).

---

### F2 — Undo

Undo the most recent score change. Single-level step-by-step undo (not a full undo tree — that would be overkill for card games).

**Reducer action:** `UNDO_SCORE` — pops the last entry from `history` and subtracts its delta from `scores`.

**UX:**
- "Undo" button in the game screen action bar (left side; smaller than "End Game")
- Disabled and visually muted (`opacity-40`) when `history.length === 0`
- After undo: show a **toast notification** for 2 seconds:
  `"Undone: +13 for Alice"` (using the player's name and the undone delta)
- Toast appears above the action bar, slides in from below, then fades out

**Toast implementation:**
- `Toast` component in `src/components/shared/Toast.tsx`
- Props: `{ message: string; visible: boolean }`
- Rendered in `GameScreen` with local `useState<{ message: string; visible: boolean }>`
- `GameScreen` triggers a 2-second auto-dismiss via `setTimeout` in the undo handler

---

### F3 — Score History Drawer

A bottom sheet listing every round's score change in reverse chronological order. Lets players review the game without mentally tracking rounds.

**New component:** `src/components/game/HistorySheet.tsx`

**Data displayed:** Each `history` entry (most recent first) shows:
- Player name
- Delta with sign and color (`+13` in emerald, `−5` in rose)
- The player's cumulative score *after* that entry (computed by walking the history array)

**Layout:**
```
┌─────────────────────────────┐
│ Score History          ╳   │  ← title + close button
├─────────────────────────────┤
│ Alice          +13      43  │
│ Bob            −5       12  │
│ Alice          +7       30  │
│ …                           │
├─────────────────────────────┤
│ (empty state: "No scores    │
│  recorded yet.")            │
└─────────────────────────────┘
```

**Trigger:** "History" button in the game screen action bar (centre; secondary styling).

**Props interface** (implement `ScoreInputProps`-style in a separate file, or inline):
```typescript
interface HistorySheetProps {
  open: boolean
  players: Player[]
  history: Array<{ playerId: string; delta: number }>
  onClose: () => void
}
```

**Focus trap:** Same `useEffect` pattern as `ConfirmSheet` and `ScoreInputSheet`.

---

### F4 — localStorage Persistence

Persist game state across page refreshes. Essential for a mobile PWA where the browser may kill the tab.

**Key:** `'pointer-game-state'`

**Mechanism:**
1. In `GameContext.tsx`, detect a saved state at startup:
   ```typescript
   function loadInitialState(): GameState {
     try {
       const raw = localStorage.getItem('pointer-game-state')
       if (raw) return JSON.parse(raw) as GameState
     } catch {
       // corrupted data — fall through
     }
     return initialState
   }
   ```
2. Pass the loaded value as the lazy initializer to `useReducer`:
   ```typescript
   const [state, dispatch] = useReducer(gameReducer, undefined, loadInitialState)
   ```
3. `useEffect` to persist on every state change:
   ```typescript
   useEffect(() => {
     localStorage.setItem('pointer-game-state', JSON.stringify(state))
   }, [state])
   ```
4. `NEW_GAME` reducer already returns `initialState`, which will overwrite localStorage on the next persist cycle. No special clearing needed.

**Resume prompt:**
When the app first loads with a saved `phase` of `'game'` or `'summary'`, show a resume prompt before the user sees the game or summary screen. Use `ConfirmSheet`:

- Title: `"Resume game?"`
- Description: `"You have an in-progress game with {n} players."`
- Confirm: `"Resume"` (primary, non-destructive)
- Cancel: `"Start fresh"` (acts as destructive — clears state)

**Implementation sketch for App.tsx:**
```typescript
const { state, dispatch } = useGame()
const [showResume, setShowResume] = useState(
  () => state.phase !== 'setup'
)

function handleDiscard() {
  dispatch({ type: 'NEW_GAME' })
  setShowResume(false)
}
```

The `ConfirmSheet` renders on top of whatever phase is active until the user decides. `destructive` is set on the "Start fresh" button path (or use cancel label "Start fresh" with `onCancel` dispatching `NEW_GAME`).

---

### F5 — Sheet Entrance Animations

All bottom sheets (ConfirmSheet, ScoreInputSheet, HistorySheet) should slide up from the bottom on open rather than appearing instantly. This makes the UI feel native.

**Approach:** CSS transitions on the sheet div, not a JS animation library.

**Pattern for each sheet:**
```
// When open=true → translate-y-0 (visible)
// When open=false → translate-y-full (offscreen below)
// Transition: transition-transform duration-300 ease-out
```

Because sheets currently use `if (!open) return null` (unmounting when closed), the exit animation won't play by default. Two options:

**Option A — Always-mounted with visibility toggle:**
- Remove `if (!open) return null`
- Instead use `aria-hidden`, `pointer-events-none`, and CSS to hide/show
- The sheet stays mounted so both enter and exit animations play

**Option B — Enter-only animation (simpler):**
- Keep `if (!open) return null`
- Add a small enter animation using Tailwind's `animate-` utilities or a `@keyframes` block in `index.css`
- Exit is instant (acceptable for MVP)

**Recommended:** Option B for simplicity. Add to `index.css`:
```css
@keyframes slide-up {
  from { transform: translateY(100%); }
  to   { transform: translateY(0); }
}
.animate-slide-up {
  animation: slide-up 0.25s ease-out;
}
```
Apply `animate-slide-up` to the sheet `<div>` in each component.

**Backdrop:** Animate opacity from 0 to 0.5 on the same timing.

---

### F6 — Score Change Feedback

After a score is submitted via `ScoreInputSheet`, the updated score on the player card should briefly flash to draw the eye. This completes the interaction loop.

**Approach:** When a score changes, apply a CSS class (`animate-score-flash`) to the score `<span>` for one animation cycle.

**Implementation:** In `PlayerCard`, track `prevScore` via `useRef`. When `score !== prevScore`, set a local `flashing` state to `true` for 400ms then back to `false`.

```tsx
const prevScore = useRef(score)
const [flashing, setFlashing] = useState(false)

useEffect(() => {
  if (score !== prevScore.current) {
    prevScore.current = score
    setFlashing(true)
    const t = setTimeout(() => setFlashing(false), 400)
    return () => clearTimeout(t)
  }
}, [score])
```

The `<span>` gets `${flashing ? 'animate-score-flash' : ''}`. The keyframe:
```css
@keyframes score-flash {
  0%   { opacity: 1; transform: scale(1); }
  30%  { opacity: 0.5; transform: scale(1.15); }
  100% { opacity: 1; transform: scale(1); }
}
```

---

### F7 — Dark Mode Audit

Verify every screen and component renders correctly under `prefers-color-scheme: dark`.

**Checklist items:**
- `SetupScreen`: input, player list items, Add button, Start Game button
- `SummaryScreen`: rank badges, player names, scores, Winner badge, action buttons
- `ConfirmSheet`: already has dark variants — verify
- `Toast`: needs dark-safe colours (currently planned as dark-only since it only appears on the game screen, which is always dark)
- All contrast ratios ≥ 4.5:1 for body text, ≥ 3:1 for large text/UI components

---

## Updated State Shape

```typescript
export interface GameState {
  phase: GamePhase
  players: Player[]
  scores: Record<string, number>
  history: Array<{ playerId: string; delta: number }>
}

export const initialState: GameState = {
  phase: 'setup',
  players: [],
  scores: {},
  history: [],
}
```

---

## Updated Reducer Actions

| Action | Payload | Change from M1 |
|--------|---------|----------------|
| `ADD_PLAYER` | `{ name }` | Unchanged |
| `REMOVE_PLAYER` | `{ id }` | **Update:** also remove all history entries for this player |
| `START_GAME` | — | Unchanged |
| `UPDATE_SCORE` | `{ id, delta }` | **Update:** also append `{ playerId: id, delta }` to history |
| `UNDO_SCORE` | — | **New:** pop last history entry, subtract delta from scores |
| `END_GAME` | — | Unchanged |
| `PLAY_AGAIN` | — | **Update:** also reset `history: []` |
| `NEW_GAME` | — | Returns initialState (history implicitly cleared) |

---

## Game Screen Action Bar Layout

After Milestone 2, the bottom bar has three interactive zones:

```
┌──────────────────────────────────────────────────┐
│  [Undo ↩]       [History ≡]                      │  ← secondary row
│  [             End Game              ]            │  ← primary destructive
└──────────────────────────────────────────────────┘
```

- "Undo ↩" — left side, muted/secondary style, disabled when `history.length === 0`
- "History ≡" — right side, muted/secondary style
- "End Game" — full-width, red, same as before

---

## File Structure Changes

| File | Change |
|------|--------|
| `src/state/types.ts` | Add `history` field to `GameState` and `initialState` |
| `src/state/gameReducer.ts` | Update `UPDATE_SCORE`, `REMOVE_PLAYER`, `PLAY_AGAIN`; add `UNDO_SCORE` |
| `src/state/GameContext.tsx` | Add `loadInitialState`, lazy reducer init, persist `useEffect` |
| `src/components/game/GameScreen.tsx` | Undo handler, Toast state, History sheet state, action bar layout |
| `src/components/game/PlayerCard.tsx` | Score flash animation |
| `src/components/game/HistorySheet.tsx` | **New** — score history drawer |
| `src/components/shared/Toast.tsx` | **New** — ephemeral notification |
| `src/components/shared/ConfirmSheet.tsx` | Add slide-up animation |
| `src/components/shared/ScoreInputSheet.tsx` | Add slide-up animation |
| `src/App.tsx` | Add resume prompt logic |
| `src/index.css` | Add `@keyframes` for slide-up, score-flash |

---

## Testing Requirements

Every new file gets a test file. Update affected existing tests.

**New test files:**
- `src/state/gameReducer.test.ts` — add tests for `UNDO_SCORE`, updated `UPDATE_SCORE` (history), updated `REMOVE_PLAYER` (history filtering), updated `PLAY_AGAIN` (history cleared)
- `src/components/game/HistorySheet.test.tsx` — renders history entries, empty state, close button, Escape key
- `src/components/shared/Toast.test.tsx` — renders message when visible, hidden when not

**Updated test files:**
- `src/components/game/GameScreen.test.tsx` — Undo button exists/disabled/enabled, clicking Undo shows toast, History button opens sheet
- `src/state/GameContext.test.tsx` — **New** — localStorage loads saved state, persists on change, `NEW_GAME` clears effectively

---

## Design Constraints

All constraints from previous milestones carry forward:

- Min 48×48px touch targets on all interactive elements
- System font stack only
- Min 4.5:1 contrast for all body text
- Dark mode via `prefers-color-scheme` — game screen always dark
- Bottom sheet pattern for all overlays (no modals, no full-screen takeovers)
- No external state libraries, no UI component library

---

## Todo List

### State layer — history field
- [ ] Add `history: Array<{ playerId: string; delta: number }>` to `GameState` in `types.ts`
- [ ] Add `history: []` to `initialState`
- [ ] Update `UPDATE_SCORE` case to append `{ playerId: id, delta }` to `history`
- [ ] Update `REMOVE_PLAYER` case to filter out history entries for the removed player
- [ ] Update `PLAY_AGAIN` case to reset `history: []`
- [ ] Add `UNDO_SCORE` action to `GameAction` union
- [ ] Implement `UNDO_SCORE` case: pop last history entry, subtract delta from `scores[playerId]`; no-op if history is empty

### State layer — localStorage persistence
- [ ] Add `loadInitialState()` function in `GameContext.tsx` (reads and parses localStorage)
- [ ] Switch `useReducer` to use lazy initializer: `useReducer(gameReducer, undefined, loadInitialState)`
- [ ] Add `useEffect` to persist state to localStorage on every change
- [ ] Verify `NEW_GAME` effectively clears persisted state on next render cycle

### App — resume prompt
- [ ] In `App.tsx`, add local `showResume` state, initialised to `state.phase !== 'setup'`
- [ ] Render `<ConfirmSheet>` for resume prompt when `showResume` is true
- [ ] "Resume" confirm: set `showResume = false` (keeps loaded state)
- [ ] "Start fresh" cancel: dispatch `NEW_GAME`, set `showResume = false`

### Shared — Toast
- [ ] Create `src/components/shared/Toast.tsx` with `{ message, visible }` props
- [ ] Style: fixed position above action bar, dark pill, slide-in from below
- [ ] Animate: enter on `visible = true`, no exit animation (unmount on `visible = false`)
- [ ] Write `Toast.test.tsx`

### Game Screen — Undo
- [ ] Add `undoToast` state (`{ message: string; visible: boolean }`) to `GameScreen`
- [ ] Add `handleUndo` function: dispatch `UNDO_SCORE`, compute toast message from last history entry, show toast for 2s
- [ ] Add "Undo" button to action bar (left side, secondary style, `min-h-12 min-w-16`)
- [ ] Disable "Undo" when `state.history.length === 0`
- [ ] Render `<Toast>` in `GameScreen`
- [ ] Update `GameScreen.test.tsx`: undo button disabled initially, enabled after a score, clicking dispatches, toast appears

### Shared — HistorySheet
- [ ] Create `src/components/game/HistorySheet.tsx`
- [ ] Props: `{ open, players, history, onClose }`
- [ ] Compute cumulative scores by replaying `history` in order (walk forward, not backward)
- [ ] Render entries in reverse order (most recent first)
- [ ] Colour-code deltas: emerald for positive, rose for negative
- [ ] Render empty state message when `history` is empty
- [ ] Add focus trap (copy `useEffect` pattern from `ConfirmSheet`)
- [ ] Add close button in sheet header; close on Escape and backdrop click
- [ ] Write `HistorySheet.test.tsx`

### Game Screen — History button
- [ ] Add `historyOpen` state to `GameScreen`
- [ ] Add "History" button to action bar (right side of secondary row, secondary style)
- [ ] Render `<HistorySheet>` in `GameScreen`
- [ ] Update `GameScreen.test.tsx`: history button opens sheet, sheet shows entries

### Game Screen — action bar layout
- [ ] Restructure bottom action bar to two rows: secondary (Undo + History) above primary (End Game)

### Animations — sheet slide-up
- [ ] Add `@keyframes slide-up` and `.animate-slide-up` to `src/index.css`
- [ ] Add `@keyframes fade-in` for backdrop opacity
- [ ] Apply `animate-slide-up` to the sheet `<div>` in `ConfirmSheet`
- [ ] Apply `animate-slide-up` to the sheet `<div>` in `ScoreInputSheet`
- [ ] Apply `animate-slide-up` to the sheet `<div>` in `HistorySheet`
- [ ] Apply backdrop fade-in class to all sheet backdrop `<div>`s

### Animations — score flash
- [ ] Add `@keyframes score-flash` and `.animate-score-flash` to `src/index.css`
- [ ] In `PlayerCard`, track `prevScore` with `useRef` and `flashing` with `useState`
- [ ] Add `useEffect` to set `flashing = true` for 400ms when `score` changes
- [ ] Apply `animate-score-flash` conditionally to the score `<span>`

### Dark mode audit
- [ ] Verify `SetupScreen` input has correct dark border/background/text variants
- [ ] Verify `SetupScreen` player list items read clearly in dark mode
- [ ] Verify `SummaryScreen` rank numbers, names, and score values contrast in dark mode
- [ ] Verify `SummaryScreen` Winner badge (amber) reads at 4.5:1 in dark mode
- [ ] Verify all buttons across all screens meet contrast in both modes
- [ ] Test in browser DevTools with forced dark mode preference

### Tests — existing files
- [ ] `src/state/gameReducer.test.ts`: add `UNDO_SCORE` tests (normal, empty history no-op)
- [ ] `src/state/gameReducer.test.ts`: verify `UPDATE_SCORE` appends to `history`
- [ ] `src/state/gameReducer.test.ts`: verify `REMOVE_PLAYER` filters `history`
- [ ] `src/state/gameReducer.test.ts`: verify `PLAY_AGAIN` clears `history`
- [ ] `src/components/game/GameScreen.test.tsx`: update `buildState` calls (now includes `history`)

### New test files
- [ ] `src/components/shared/Toast.test.tsx`: visible/hidden rendering, message content
- [ ] `src/components/game/HistorySheet.test.tsx`: entries, reverse order, cumulative scores, empty state, close paths
- [ ] `src/state/GameContext.test.tsx`: localStorage load, persist on change

### Verification
- [ ] `tsc -b` exits 0
- [ ] `npm run lint` exits 0
- [ ] `npm run test:run` — all tests pass
- [ ] Manual: add 3 players, start game, enter scores → localStorage key exists in DevTools
- [ ] Manual: refresh page → game resumes with correct scores
- [ ] Manual: tap "Start fresh" on resume → fresh setup screen
- [ ] Manual: enter score, tap Undo → score reverts, toast appears and disappears
- [ ] Manual: enter 3 scores, open History → entries in reverse order with correct deltas and cumulative totals
- [ ] Manual: Play Again → history clears in drawer
- [ ] Manual: sheets slide up on open
- [ ] Manual: score number flashes briefly after each entry
- [ ] Manual: all screens in dark mode (DevTools forced) look correct
