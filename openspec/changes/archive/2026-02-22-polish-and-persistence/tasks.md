# Tasks

Converted from the original checklist. Boxes were checked against the current code, the test suite and an end-to-end run of the app's components on 2026-12-27. Unchecked items were not met or could not be confirmed.

## 1. State layer — history field

- [x] 1.1 Add `history: Array<{ playerId: string; delta: number }>` to `GameState` in `types.ts`
- [x] 1.2 Add `history: []` to `initialState`
- [x] 1.3 Update `UPDATE_SCORE` case to append `{ playerId: id, delta }` to `history`
- [x] 1.4 Update `REMOVE_PLAYER` case to filter out history entries for the removed player
- [x] 1.5 Update `PLAY_AGAIN` case to reset `history: []`
- [x] 1.6 Add `UNDO_SCORE` action to `GameAction` union
- [x] 1.7 Implement `UNDO_SCORE` case: pop last history entry, subtract delta from `scores[playerId]`; no-op if history is empty

## 2. State layer — localStorage persistence

- [x] 2.1 Add `loadInitialState()` function in `GameContext.tsx` (reads and parses localStorage)
- [x] 2.2 Switch `useReducer` to use lazy initializer: `useReducer(gameReducer, undefined, loadInitialState)`
- [x] 2.3 Add `useEffect` to persist state to localStorage on every change
- [x] 2.4 Verify `NEW_GAME` effectively clears persisted state on next render cycle

## 3. App — resume prompt

- [x] 3.1 In `App.tsx`, add local `showResume` state, initialised to `state.phase !== 'setup'`
- [x] 3.2 Render `<ConfirmSheet>` for resume prompt when `showResume` is true
- [x] 3.3 "Resume" confirm: set `showResume = false` (keeps loaded state)
- [x] 3.4 "Start fresh" cancel: dispatch `NEW_GAME`, set `showResume = false`

## 4. Shared — Toast

- [x] 4.1 Create `src/components/shared/Toast.tsx` with `{ message, visible }` props
- [ ] 4.2 Style: fixed position above action bar, dark pill, slide-in from below — **open:** the toast sits 96px from the bottom but the action bar is about 133px tall, so they overlap
- [x] 4.3 Animate: enter on `visible = true`, no exit animation (unmount on `visible = false`)
- [x] 4.4 Write `Toast.test.tsx`

## 5. Game Screen — Undo

- [x] 5.1 Add `undoToast` state (`{ message: string; visible: boolean }`) to `GameScreen`
- [x] 5.2 Add `handleUndo` function: dispatch `UNDO_SCORE`, compute toast message from last history entry, show toast for 2s
- [ ] 5.3 Add "Undo" button to action bar (left side, secondary style, `min-h-12 min-w-16`) — **open:** the button exists but is `min-h-10` (40px), not `min-h-12`
- [x] 5.4 Disable "Undo" when `state.history.length === 0`
- [x] 5.5 Render `<Toast>` in `GameScreen`
- [x] 5.6 Update `GameScreen.test.tsx`: undo button disabled initially, enabled after a score, clicking dispatches, toast appears

## 6. Shared — HistorySheet

- [x] 6.1 Create `src/components/game/HistorySheet.tsx`
- [x] 6.2 Props: `{ open, players, history, onClose }`
- [x] 6.3 Compute cumulative scores by replaying `history` in order (walk forward, not backward)
- [x] 6.4 Render entries in reverse order (most recent first)
- [x] 6.5 Colour-code deltas: emerald for positive, rose for negative
- [x] 6.6 Render empty state message when `history` is empty
- [x] 6.7 Add focus trap (copy `useEffect` pattern from `ConfirmSheet`)
- [x] 6.8 Add close button in sheet header; close on Escape and backdrop click
- [x] 6.9 Write `HistorySheet.test.tsx`

## 7. Game Screen — History button

- [x] 7.1 Add `historyOpen` state to `GameScreen`
- [x] 7.2 Add "History" button to action bar (right side of secondary row, secondary style)
- [x] 7.3 Render `<HistorySheet>` in `GameScreen`
- [x] 7.4 Update `GameScreen.test.tsx`: history button opens sheet, sheet shows entries

## 8. Game Screen — action bar layout

- [x] 8.1 Restructure bottom action bar to two rows: secondary (Undo + History) above primary (End Game)

## 9. Animations — sheet slide-up

- [x] 9.1 Add `@keyframes slide-up` and `.animate-slide-up` to `src/index.css`
- [x] 9.2 Add `@keyframes fade-in` for backdrop opacity
- [x] 9.3 Apply `animate-slide-up` to the sheet `<div>` in `ConfirmSheet`
- [x] 9.4 Apply `animate-slide-up` to the sheet `<div>` in `ScoreInputSheet`
- [x] 9.5 Apply `animate-slide-up` to the sheet `<div>` in `HistorySheet`
- [x] 9.6 Apply backdrop fade-in class to all sheet backdrop `<div>`s

## 10. Animations — score flash

- [x] 10.1 Add `@keyframes score-flash` and `.animate-score-flash` to `src/index.css`
- [x] 10.2 In `PlayerCard`, track `prevScore` with `useRef` and `flashing` with `useState`
- [x] 10.3 Add `useEffect` to set `flashing = true` for 400ms when `score` changes
- [x] 10.4 Apply `animate-score-flash` conditionally to the score `<span>`

## 11. Dark mode audit

- [x] 11.1 Verify `SetupScreen` input has correct dark border/background/text variants
- [x] 11.2 Verify `SetupScreen` player list items read clearly in dark mode
- [ ] 11.3 Verify `SummaryScreen` rank numbers, names, and score values contrast in dark mode — **open:** rank numbers are about 3.1:1 in dark mode
- [x] 11.4 Verify `SummaryScreen` Winner badge (amber) reads at 4.5:1 in dark mode
- [ ] 11.5 Verify all buttons across all screens meet contrast in both modes — **open:** the remove (×) button is about 2.4:1 in light mode
- [ ] 11.6 Test in browser DevTools with forced dark mode preference — **open:** not confirmed; needs a browser

## 12. Tests — existing files

- [x] 12.1 `src/state/gameReducer.test.ts`: add `UNDO_SCORE` tests (normal, empty history no-op)
- [x] 12.2 `src/state/gameReducer.test.ts`: verify `UPDATE_SCORE` appends to `history`
- [x] 12.3 `src/state/gameReducer.test.ts`: verify `REMOVE_PLAYER` filters `history`
- [x] 12.4 `src/state/gameReducer.test.ts`: verify `PLAY_AGAIN` clears `history`
- [x] 12.5 `src/components/game/GameScreen.test.tsx`: update `buildState` calls (now includes `history`)

## 13. New test files

- [x] 13.1 `src/components/shared/Toast.test.tsx`: visible/hidden rendering, message content
- [x] 13.2 `src/components/game/HistorySheet.test.tsx`: entries, reverse order, cumulative scores, empty state, close paths
- [x] 13.3 `src/state/GameContext.test.tsx`: localStorage load, persist on change

## 14. Verification

- [x] 14.1 `tsc -b` exits 0
- [x] 14.2 `npm run lint` exits 0
- [x] 14.3 `npm run test:run` — all tests pass
- [x] 14.4 Manual: add 3 players, start game, enter scores → localStorage key exists in DevTools
- [x] 14.5 Manual: refresh page → game resumes with correct scores
- [x] 14.6 Manual: tap "Start fresh" on resume → fresh setup screen
- [x] 14.7 Manual: enter score, tap Undo → score reverts, toast appears and disappears
- [x] 14.8 Manual: enter 3 scores, open History → entries in reverse order with correct deltas and cumulative totals
- [x] 14.9 Manual: Play Again → history clears in drawer
- [ ] 14.10 Manual: sheets slide up on open — **open:** styles are applied; not confirmed visually
- [ ] 14.11 Manual: score number flashes briefly after each entry — **open:** styles are applied; not confirmed visually
- [ ] 14.12 Manual: all screens in dark mode (DevTools forced) look correct — **open:** not confirmed; needs a browser
