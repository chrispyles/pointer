# Design

## Context

Two places decide who is winning. `GameScreen` finds the leader with a `reduce`, and `SummaryScreen` sorts the players. Both hard-code "highest", and both resolve ties by the order players were added. Neither result is stored, so changing the rule only changes how the scores are read.

`GameProvider` loads the saved JSON as it is, without filling in missing fields, so games already saved on people's phones will not have a new field. `NEW_GAME` returns `initialState`, and `PLAY_AGAIN` keeps every field it does not reset.

At 375×550 a 10-player game has little spare height. The header is about 44px tall.

## Goals / Non-Goals

**Goals:**
- One definition of who is winning, used by both screens
- A forgotten rule can be fixed at any point without losing scores
- Games in progress survive the update

**Non-Goals:**
- Sorting the cards by score during a game
- Showing shared ranks for ties
- Choosing a game such as Hearts to set the rule automatically
- Recording rule changes in the history, or undoing them with Undo

## Decisions

### Store `lowestWins: boolean` in `GameState`
It defaults to `false` in `initialState`, and a `SET_LOWEST_WINS` action with a boolean payload changes it in any phase. This gives Play Again, New Game and saving the right behaviour without extra code. A `'highest' | 'lowest'` value was considered, but there are only two options and the setup control is a switch.

### Share one ranking helper
A new `src/state/rankPlayers.ts` returns the players in winning order. The summary lists them, and the game screen highlights the first. JavaScript's sort keeps equal items in order, which preserves today's tie rule. Changing each screen separately was considered, but the leader and the winner could then disagree.

### Fill in missing fields when loading
`loadInitialState` merges the saved game over `initialState`, so an older save gets `lowestWins: false`. Changing the storage key or adding a version number would lose games in progress or add code this change does not need.

### A native checkbox with `role="switch"` on setup
It brings keyboard support and state announcements with no library. The whole row is its label and at least 48px high, between the player list and Start Game. The on and off states differ by the knob's position as well as colour. Setup has no scores to affect, so it needs no confirmation.

### One shared `ScoringRuleButton` for the game and summary
It shows the current rule and owns its sheet, so both screens behave the same. The sheet is the existing `ConfirmSheet`, which already handles focus, Escape and the backdrop. It names the other rule in the title, explains that scores stay the same, and offers "Switch" and "Cancel". With only two rules, a list of options would add a step without adding a choice.

The button's accessible name is its visible text, so voice control can match it. The game screen is always dark and the summary follows the device, so the button needs a dark variant.

### Keep the button in the game header
It sits on the right, on the same line as "Pointer". The header grows from about 44px to 48px to fit the touch target. A row of its own would take another 48px and stop 10 totals fitting at 375×550.

### Leave the undo message where it is
It covers the header for 2 seconds, including the new button. Moving or narrowing it would cut names short, and the rule is rarely changed straight after an undo.

On the summary, the button goes beside the "Final scores" line.

## Risks / Trade-offs

- [Someone switches by accident] → It takes a tap and a confirmation, and switching back is the same two taps.
- [The larger header leaves less room for cards] → It takes about 1px from each of five rows. The browser check covers 10 players at 375×550.
- [Someone who mostly plays Hearts must set the rule for every New Game] → Play Again keeps it, and it can now be fixed at any point.
- [An older version of the app opens a newer save] → It ignores the extra field and treats the highest score as winning. No data is lost.
