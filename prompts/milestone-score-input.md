# Milestone — Score Input: Signed Delta Numpad

## Goal

Replace the fixed-increment `+/−` stepper buttons on `PlayerCard` with a **signed delta numpad** bottom sheet. Tapping a player's score opens a custom 3×4 numpad where the user types the round delta (e.g. `+13` or `−5`), then confirms. The `increment` concept is removed entirely. The implementation establishes a clean extensibility boundary so future input methods are drop-in replacements.

---

## Context

**Pointer** is a mobile-first PWA for tracking scores in card games (Hearts, Spades, Poker, etc.). It is fully client-side with no backend.

Card games have wildly different scoring structures (Hearts: 1–26 per round, Spades: multiples of 10, Poker: arbitrary chip counts). A fixed increment forces too many taps for large scores and creates setup friction. A free-form signed delta numpad solves all these cases uniformly.

**Tech stack:**
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS v4 (utility-first styling)
- React `useReducer` + Context API (state management)
- No UI component library

**Design constraints:**
- Mobile-first; minimum 375px viewport, single-column layout
- All interactive elements: minimum 48×48px touch target
- System font stack only
- Minimum 4.5:1 contrast ratio for all text
- Dark mode via `prefers-color-scheme`; game screen always dark
- Destructive actions require confirmation bottom sheet

---

## Extensibility Architecture

```
PlayerCard.onScoreInput() → GameScreen.activePlayerId state
                                       ↓
                           <ScoreInputSheet> (or future: <ScoreDrum>, etc.)
                                       ↓
                           dispatch UPDATE_SCORE with delta
```

- **PlayerCard** knows only that score input *will happen* — not how.
- **GameScreen** manages which player is active and *which component* handles input.
- **ScoreInputSheet** (and future alternatives) share a common `ScoreInputProps` interface.

---

## State Changes

Removed from `GameState`:
- `increment: number` — no longer needed; deltas are typed freely

Removed from `GameAction`:
- `SET_INCREMENT` — no longer dispatched anywhere

---

## File Structure

| File | Change |
|------|--------|
| `src/state/types.ts` | Remove `increment` |
| `src/state/gameReducer.ts` | Remove `SET_INCREMENT` |
| `src/components/setup/SetupScreen.tsx` | Remove increment selector section |
| `src/components/shared/ScoreInputProps.ts` | **New** — shared interface |
| `src/components/shared/ScoreInputSheet.tsx` | **New** — numpad bottom sheet |
| `src/components/game/PlayerCard.tsx` | Remove steppers, add `onScoreInput` |
| `src/components/game/GameScreen.tsx` | Wire `activePlayerId` + `ScoreInputSheet` |

---

## ScoreInputSheet Spec

### Local state
```typescript
{ digits: string; positive: boolean }
```
Initialised to `{ digits: '', positive: true }`, reset on every `open → true` transition.

### Numpad layout (3-column CSS grid)
```
[ 7 ] [ 8 ] [ 9 ]
[ 4 ] [ 5 ] [ 6 ]
[ 1 ] [ 2 ] [ 3 ]
[+/−] [ 0 ] [ ⌫ ]
```

- Max 4 digits; no leading zeros (tapping `0` when digits is `''` is a no-op)
- `+/−` toggle: changes `positive`; visually distinct when negative (rose tint)
- `⌫`: removes last character of `digits`

### Display
Large `text-6xl font-bold tabular-nums` showing `+13` or `−5`.
- Green (`text-emerald-400`) when positive
- Red (`text-rose-400`) when negative
- Muted placeholder `0` when empty

### Done button
Disabled (`opacity-40 pointer-events-none`) when `digits === ''` or `parseInt(digits) === 0`.

### Focus trap
Copy the two `useEffect` hooks from `ConfirmSheet.tsx`:
- `FOCUSABLE` selector, focus-on-open/restore-on-close
- Tab-cycling + Escape keyboard handler

---

## Design Constraints

- Sheet is always dark (`bg-zinc-900`) since it opens from the game screen
- Numpad buttons: `min-h-14` touch targets
- Score display resets on every open, not remembered between rounds
- Submitting `0` is disallowed (Done button disabled)
- Negative value: multiply result by −1 before dispatching

---

## Todo List

### State layer
- [x] Remove `increment: number` from `GameState` interface in `types.ts`
- [x] Remove `increment: 1` from `initialState`
- [x] Remove `SET_INCREMENT` from `GameAction` union in `gameReducer.ts`
- [x] Remove `case 'SET_INCREMENT':` from reducer switch

### SetupScreen
- [x] Remove `INCREMENT_OPTIONS` constant
- [x] Remove the entire "Score increment" `<div className="mt-6">` section

### Shared interface
- [x] Create `src/components/shared/ScoreInputProps.ts` with `ScoreInputProps` interface

### ScoreInputSheet
- [x] Create `src/components/shared/ScoreInputSheet.tsx`
- [x] Implement local state `{ digits, positive }`
- [x] Reset state on `open → true` transition
- [x] Implement `handleDigit` (max 4 digits, no leading zeros)
- [x] Implement `handleBackspace`
- [x] Implement `handleToggleSign`
- [x] Implement numpad 3×4 grid layout
- [x] Implement signed display (emerald/rose/muted)
- [x] Disable Done when digits empty or value is 0
- [x] Copy focus-trap `useEffect` hooks from `ConfirmSheet.tsx`
- [x] Implement backdrop click → `onCancel`
- [x] Implement Escape key → `onCancel`

### PlayerCard
- [x] Remove `increment` prop
- [x] Remove both stepper buttons and `dispatch` import
- [x] Make entire centre a `<button onClick={onScoreInput}>`
- [x] Add `active:opacity-70` press feedback
- [x] Add `"tap to score"` hint label (`aria-hidden`)

### GameScreen
- [x] Add `activePlayerId` state
- [x] Derive `activePlayer` from state
- [x] Remove `increment` prop from `PlayerCard` render
- [x] Add `onScoreInput={() => setActivePlayerId(player.id)}`
- [x] Add `handleScoreSubmit` function
- [x] Render `<ScoreInputSheet>` below `<ConfirmSheet>`

### Verification
- [x] `tsc -b` exits 0
- [x] `npm run lint` exits 0
- [ ] Manual flow: setup → game → tap score → numpad opens
- [ ] Type `1`, `3` → `+13` → Done → score +13
- [ ] Type `5` → `+/−` → `−5` → Done → score −5
- [ ] Backspace → Done stays disabled when empty
- [ ] Backdrop tap → sheet closes, score unchanged
- [ ] Escape → sheet closes, score unchanged
- [ ] Play Again → scores reset; numpad still works
