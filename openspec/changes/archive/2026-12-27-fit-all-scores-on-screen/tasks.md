# Tasks

## 1. Player card

- [x] 1.1 Add the `compact` option to `PlayerCard`, showing only name and total, with a star and hidden "Leader" text for the leader; verify `PlayerCard` tests cover both versions, with and without the lead
- [x] 1.2 Keep names on one line with an ellipsis in both versions; verify in a browser that a 40-character name is shortened and a total of −12345 is not cut off

## 2. Game screen layout

- [x] 2.1 Change `GameScreen` to a full-height column with the action bar in normal flow and the card list scrolling between; verify existing `GameScreen` tests pass
- [x] 2.2 Show one column for 2–4 players and two compact columns for 5–10; verify `GameScreen` tests show the "tap to score" hint with 4 players and not with 5, with cards in the order added
- [x] 2.3 Move the undo message into the header on one line; verify existing undo and `Toast` tests pass

## 3. Integration

- [x] 3.1 Verify `npm run lint`, `npm run format:check`, `npm run coverage` and `npm run build` pass
- [x] 3.2 Measure in Chromium, for every player count from 2 to 10 at 375×550 and for 10 players at 320×568, 393×660 and 375×667: all cards visible without scrolling, touch targets at least 48px, and the undo message clear of cards and buttons
- [x] 3.3 Check in Chromium that 10 players at 667×375 can scroll to every card, and that text contrast is at least 4.5:1 in light and dark mode
