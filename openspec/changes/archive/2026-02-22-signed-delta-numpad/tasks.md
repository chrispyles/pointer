# Tasks

Converted from the original checklist. Boxes were checked against the current code, the test suite and an end-to-end run of the app's components on 2026-12-27. Unchecked items were not met or could not be confirmed.

## 1. State layer

- [x] 1.1 Remove `increment: number` from `GameState` interface in `types.ts`
- [x] 1.2 Remove `increment: 1` from `initialState`
- [x] 1.3 Remove `SET_INCREMENT` from `GameAction` union in `gameReducer.ts`
- [x] 1.4 Remove `case 'SET_INCREMENT':` from reducer switch

## 2. SetupScreen

- [x] 2.1 Remove `INCREMENT_OPTIONS` constant
- [x] 2.2 Remove the entire "Score increment" `<div className="mt-6">` section

## 3. Shared interface

- [x] 3.1 Create `src/components/shared/ScoreInputProps.ts` with `ScoreInputProps` interface

## 4. ScoreInputSheet

- [x] 4.1 Create `src/components/shared/ScoreInputSheet.tsx`
- [x] 4.2 Implement local state `{ digits, positive }`
- [x] 4.3 Reset state on `open → true` transition
- [x] 4.4 Implement `handleDigit` (max 4 digits, no leading zeros)
- [x] 4.5 Implement `handleBackspace`
- [x] 4.6 Implement `handleToggleSign`
- [x] 4.7 Implement numpad 3×4 grid layout
- [x] 4.8 Implement signed display (emerald/rose/muted)
- [x] 4.9 Disable Done when digits empty or value is 0
- [x] 4.10 Copy focus-trap `useEffect` hooks from `ConfirmSheet.tsx`
- [x] 4.11 Implement backdrop click → `onCancel`
- [x] 4.12 Implement Escape key → `onCancel`

## 5. PlayerCard

- [x] 5.1 Remove `increment` prop
- [x] 5.2 Remove both stepper buttons and `dispatch` import
- [x] 5.3 Make entire centre a `<button onClick={onScoreInput}>`
- [x] 5.4 Add `active:opacity-70` press feedback
- [x] 5.5 Add `"tap to score"` hint label (`aria-hidden`)

## 6. GameScreen

- [x] 6.1 Add `activePlayerId` state
- [x] 6.2 Derive `activePlayer` from state
- [x] 6.3 Remove `increment` prop from `PlayerCard` render
- [x] 6.4 Add `onScoreInput={() => setActivePlayerId(player.id)}`
- [x] 6.5 Add `handleScoreSubmit` function
- [x] 6.6 Render `<ScoreInputSheet>` below `<ConfirmSheet>`

## 7. Verification

- [x] 7.1 `tsc -b` exits 0
- [x] 7.2 `npm run lint` exits 0
- [x] 7.3 Manual flow: setup → game → tap score → numpad opens
- [x] 7.4 Type `1`, `3` → `+13` → Done → score +13
- [x] 7.5 Type `5` → `+/−` → `−5` → Done → score −5
- [x] 7.6 Backspace → Done stays disabled when empty
- [x] 7.7 Backdrop tap → sheet closes, score unchanged
- [x] 7.8 Escape → sheet closes, score unchanged
- [x] 7.9 Play Again → scores reset; numpad still works

## 8. Gaps found during migration

- [x] 8.1 Verify the sheet opens empty each time through the `GameScreen` tests
- [ ] 8.2 Return focus to the player card when the score sheet closes — **open:** focus is lost because the sheet remounts through its `key`
