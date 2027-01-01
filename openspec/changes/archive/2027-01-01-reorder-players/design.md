# Design

## Context

Player order is the order of `state.players`. Scores and history refer to players by id, so changing that order cannot affect them. `rankPlayers` sorts without moving equal items, and both screens treat only the first player in the result as leading or winning. A tie is therefore decided by array order, and the first player is shown as the leader at the start of every game.

A card is one large button for entering a score, and at 375×550 a 10-player game has no spare height. Setup rows are about 72px tall, so 10 players do not fit on one screen there.

`HistorySheet` and `ConfirmSheet` each contain the same focus and Escape handling.

## Goals / Non-Goals

**Goals:**
- One reordering control that behaves the same in both places
- No change to how cards are tapped or how many totals fit on screen
- Player order never decides who leads or wins

**Non-Goals:**
- Dragging the cards themselves
- Reordering on the summary screen, which is sorted by score
- Sorting automatically by name or score
- Visible up and down buttons; see Risks

## Decisions

### Return shared ranks from `rankPlayers`
It returns each player with their rank, giving equal totals the same rank and skipping the ranks they use (1, 1, 3). This is how most sports and games rank ties. The summary shows the rank and marks everyone ranked 1, and the game screen highlights the same players, so the two cannot disagree.

Each tied player gets the existing "Winner" or "Leader" label. A separate "Tie" label was considered, but sharing first place already shows it.

### No leader before the first score
With ties shared, every card would be highlighted at 0–0, which says nothing. The game screen shows leaders only when the history is not empty. The summary has no such exception: if everyone finishes level, everyone wins.

### A `MOVE_PLAYER` action with an id and a target index
The reducer moves one player and ignores unknown ids and moves that change nothing. Passing a whole new array was considered, but it could drop or duplicate a player. The saved format stays the same, so older saves load as they are.

### A sheet for reordering during a game
Holding and dragging cards was considered. Nothing on screen would reveal it, and it would compete with tapping to score and with scrolling. The sheet opens from a third button in the row with Undo and History, so the action bar stays the same height. Each move applies at once, as on setup, and Done only closes the sheet.

### One `ReorderablePlayerList` for both places
It renders the rows, handles and announcements. Setup passes in its remove button for each row; the sheet does not.

### Pointer events, with no library
Pointer events cover touch and mouse, and a drag library would add more code than this feature. Only the handle sets `touch-action: none`, so swiping elsewhere still scrolls.

The list keeps its real order during a drag. The dragged row follows the finger and the others slide out of the way with CSS transforms, then one `MOVE_PLAYER` is sent on release. Reordering live was considered, but moving the element being dragged can make the browser drop the pointer, and every step would be saved. An interrupted drag simply clears the transforms.

Row positions are measured when the drag starts, because long names can wrap and make rows different heights. Near an edge, the scrolling container scrolls and the calculation includes the distance scrolled. The sliding is skipped when the device asks for reduced motion.

### Arrow keys on the handle
The handle is a button labelled "Move Alice", at least 48×48px, with a drawn icon so that it does not depend on fonts. A polite live region announces "Alice, 2 of 3" after each move.

### Extract the sheets' shared focus handling
The new sheet would be another copy, so it moves into a `useSheetFocus` hook used by the new sheet, `HistorySheet` and `ConfirmSheet`. `ScoreInputSheet` is left alone because it also handles number keys and resetting. Existing sheet tests must pass unchanged.

## Risks / Trade-offs

- [VoiceOver users on a phone without a keyboard may not be able to reorder] → Accepted in favour of simpler rows. Players can still be removed and re-added in order on setup. Visible buttons can be added later using the same action.
- [Several cards can be highlighted at once, such as when one player in a lowest-score game takes the first points] → That is accurate, since everyone else is level in the lead.
- [Existing tests expect a leader at 0–0 and a single tied leader] → Update them with the specs, in the same tasks.
- [Jest cannot measure layout or real drags] → Put the position calculation in a pure function with its own tests, and test real touch drags in a browser.
- [Three buttons are tight on a 320px screen] → Reduce their side padding, and check at 320px that no label wraps or is cut off.
- [iOS Safari may treat a drag differently from Chromium] → Try it on an iPhone before archiving.
