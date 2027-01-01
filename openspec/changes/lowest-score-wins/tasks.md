# Tasks

## 1. Scoring rule

- [x] 1.1 Add `lowestWins` to `GameState` and a `SET_LOWEST_WINS` action, and add the action to `CLAUDE.md`; verify reducer tests cover turning it on and off in every phase with scores and history unchanged, adding and removing players, Undo and Play Again keeping it, New Game clearing it, and immutability
- [x] 1.2 Merge saved games over `initialState` when loading; verify tests show that a save without `lowestWins` keeps its players, scores and history with the highest score winning, and that a saved `lowestWins: true` is restored
- [x] 1.3 Add `src/state/rankPlayers.ts`; verify `rankPlayers.test.ts` covers both rules, ties, negative totals and leaving its input unchanged

## 2. Screens

- [x] 2.1 Add the "Lowest score wins" switch to the setup screen and mention it in `README.md`; verify tests find it by its switch role and name, off by default, and toggle it by tap and keyboard
- [x] 2.2 Add `src/components/shared/ScoringRuleButton.tsx`, reusing `ConfirmSheet`; verify its tests cover both rules, switching each way, and Cancel, backdrop and Escape leaving the rule unchanged
- [x] 2.3 Use `rankPlayers` for the leader and put the button in the game header; verify tests cover the leader under both rules, ties, the leader moving after a switch with totals unchanged, and the existing undo message test still passing
- [x] 2.4 Use `rankPlayers` for the summary and put the button beside "Final scores"; verify tests cover the order and Winner badge under both rules, the winner changing after a switch, and Play Again keeping the rule

## 3. Integration

- [ ] 3.1 Verify tests, lint, formatting, type check and build all pass
- [ ] 3.2 Verify in a browser, in light and dark mode: a full game with the rule switched mid-game and on the summary, including a refresh and Play Again; a game saved by the live version resumes; the switch and button are at least 48px high with text contrast of at least 4.5:1; the accessibility checker finds no problems; all 10 totals still fit at 375×550; and the undo message covers no card or action bar button
