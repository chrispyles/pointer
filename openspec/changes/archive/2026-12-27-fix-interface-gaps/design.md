# Design

## Context

`ConfirmSheet` has one `onCancel` callback for its button, backdrop and Escape. `ScoreInputSheet` is reset by changing its React `key`. The toast has a fixed offset from the bottom of the screen. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Small fixes that keep existing component boundaries

**Non-Goals:**
- Extracting the duplicated focus trap into a shared hook
- Redesigning the resume prompt or colour palette

## Decisions

### Add an optional `onDismiss` to `ConfirmSheet`
Backdrop and Escape call `onDismiss`, which defaults to `onCancel`, so the End Game sheet is unaffected. `App` passes its resume handler. Swapping the buttons so "Resume" is the cancel action was rejected because it would make "Start fresh" the prominent button.

### Reset the score sheet during render instead of by `key`
The `key` remounts the sheet on close, which discards the element to refocus. `GameScreen` will drop the `key`, and the sheet will compare `open` with its previous value and clear its digits and sign when it opens. This is React's documented pattern for adjusting state when a prop changes, and avoids setting state in an effect, which the lint rules reject.

### Position the toast relative to the action bar
`GameScreen` renders `Toast` inside the fixed action bar, and the toast is placed just above the bar's top edge (`absolute bottom-full`). A larger fixed offset would break again when the bar's height changes.

The taller buttons make the bar about 141px high, so the player list's bottom padding grows from 128px to 160px to keep the last card reachable.

### Replace low-contrast colours consistently
Ratios were calculated from the Tailwind v4 palette. The lowest replacement is red-600 on white, at 4.77:1.

| Text | Light | Dark |
|---|---|---|
| Setup hint, remove button, summary ranks, "tap to score" | zinc-600 | zinc-400 |
| Player name on cards | zinc-600 | zinc-400 (unchanged) |
| Name input placeholder | zinc-500 | zinc-400 |
| Add-player error | red-600 | red-400 |
| Leader badge, Winner badge, winner's rank | amber-700 | amber-400 |
| Score sheet placeholder 0, empty history message | zinc-400 (always dark) | zinc-400 |

## Risks / Trade-offs

- [jsdom cannot check layout or rendered colour] → Calculate contrast from the palette, and check layout once in a real browser.
- [iOS Safari does not focus buttons when tapped] → Focus return mainly helps keyboard and assistive technology users; touch behaviour is unchanged.
