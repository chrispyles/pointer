# Tasks

Converted from the original checklist. Boxes were checked against the current code, the test suite and an end-to-end run of the app's components on 2026-12-27. Unchecked items were not met or could not be confirmed. Items about the increment and steppers were completed here and later removed by `signed-delta-numpad`.

## 1. Scaffolding

- [x] 1.1 Run Vite scaffold command and install dependencies
- [x] 1.2 Install and configure Tailwind CSS v4 with `@tailwindcss/vite`
- [x] 1.3 Install and configure ESLint + Prettier; add lint/format scripts to `package.json`
- [x] 1.4 Clear Vite boilerplate; set up `index.html` viewport meta tag
- [ ] 1.5 Verify `npm run dev` starts without errors — **open:** not confirmed; esbuild does not run in the ARM64 sandbox

## 2. State Layer

- [x] 2.1 Create `src/state/types.ts` with `GamePhase`, `Player`, and `GameState` types
- [x] 2.2 Create `src/state/gameReducer.ts` implementing all actions listed above
- [x] 2.3 Create `src/state/GameContext.tsx` with provider and `useGame()` hook
- [x] 2.4 Wrap `<App>` in `GameProvider` in `src/main.tsx`

## 3. Shared Components

- [x] 3.1 Build `ConfirmSheet` component with backdrop, slide-up animation, and focus trap
- [x] 3.2 Verify `ConfirmSheet` closes on backdrop tap and "Cancel" button

## 4. Setup Screen

- [x] 4.1 Build `SetupScreen` with player name input and "Add" button
- [x] 4.2 Render added players as a list with individual remove (×) buttons
- [x] 4.3 Implement validation: 2+ players, non-empty names, no duplicates
- [x] 4.4 Show inline validation message when "Start Game" is disabled
- [x] 4.5 Add score increment selector (values: 1, 5, 10, 25, 50, 100; default 1)
- [x] 4.6 Dispatch `SET_INCREMENT` and `START_GAME` on form submit

## 5. Game Screen

- [x] 5.1 Build `GameScreen` layout with scrollable player list and bottom action bar
- [x] 5.2 Build `PlayerCard` with name, score, and +/− stepper buttons
- [x] 5.3 Dispatch `UPDATE_SCORE` on stepper taps using the configured increment
- [x] 5.4 Highlight the leader's card (highest score)
- [x] 5.5 Wire "End Game" button to open `ConfirmSheet`; dispatch `END_GAME` on confirm

## 6. Summary Screen

- [x] 6.1 Build `SummaryScreen` with players ranked by score descending
- [x] 6.2 Highlight the 1st-place player
- [x] 6.3 Wire "Play Again" button → `PLAY_AGAIN` dispatch
- [x] 6.4 Wire "New Game" button → `NEW_GAME` dispatch

## 7. App Shell

- [x] 7.1 In `App.tsx`, render `SetupScreen`, `GameScreen`, or `SummaryScreen` based on `state.phase`

## 8. Polish

- [x] 8.1 Ensure all interactive elements meet 48×48px minimum touch target
- [ ] 8.2 Verify layout is usable on a 375px viewport in browser DevTools — **open:** not confirmed; needs a browser
- [ ] 8.3 Check contrast ratios on all text elements — **open:** several light-mode labels are below 4.5:1, such as the Winner badge (about 2.1:1) and the setup hint (about 2.6:1)
- [x] 8.4 Pass `npm run lint` with no errors
