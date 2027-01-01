# Tasks

## 1. Shared wins

- [x] 1.1 Return shared ranks from `rankPlayers`; verify its tests cover ties for first, ties lower down, everyone tied and no ties, under both rules
- [x] 1.2 Mark every player ranked 1 as a winner on the summary and show shared ranks; verify tests cover two winners, a tie below first place, everyone tied, and switching the scoring rule into and out of a tie
- [x] 1.3 Highlight every tied leader during a game, and none before the first score; verify tests cover both card layouts, the start of a game, undoing back to the start, and both scoring rules, and update the tests that expect a leader at 0–0

## 2. Order and movement

- [x] 2.1 Add a `MOVE_PLAYER` action and list it in `CLAUDE.md`; verify reducer tests cover moving up, down, to each end, an unknown id, an unchanged position, scores and history staying the same, Undo and Play Again keeping the order, and immutability
- [x] 2.2 Add a pure function that turns a drag distance and measured rows into a target index; verify its tests cover both directions, rows of different heights, and dragging beyond either end

## 3. Reorderable list on setup

- [x] 3.1 Add `ReorderablePlayerList` with handles, arrow keys and announcements; verify tests cover moving with the keys, both ends, focus staying on the handle, the announcement, and no handle for one player
- [x] 3.2 Add dragging, including edge scrolling and interrupted drags; verify tests cover a completed drag sending one move and a cancelled drag sending none
- [x] 3.3 Use the list on the setup screen and mention reordering in `README.md`; verify the existing setup tests pass and a new one starts a game in the changed order

## 4. Reordering during a game

- [ ] 4.1 Extract `useSheetFocus` and use it in `HistorySheet` and `ConfirmSheet`; verify the hook has its own tests and the existing sheet tests pass unchanged
- [ ] 4.2 Add `ReorderSheet`; verify tests cover opening, moving a player, and closing with Done, the backdrop and Escape with moves kept
- [ ] 4.3 Add the Reorder button to the action bar; verify tests cover the cards changing order with totals, history and leaders unchanged, and focus returning to the button

## 5. Integration

- [ ] 5.1 Verify tests, lint, formatting, type check and build all pass
- [ ] 5.2 Verify in a browser with real touch input, in light and dark mode: dragging up and down in both places; dragging to both ends of a 10-player setup list; swiping to scroll without moving anyone; a refresh and Play Again keeping the order; tied leaders and winners in both card layouts; no label wrapping or cut off at 320px; all 10 totals still fitting at 375×550; controls at least 48px; and no problems from the accessibility checker
- [ ] 5.3 On an iPhone, verify that dragging works on the setup screen and in the sheet without the page scrolling or text being selected
