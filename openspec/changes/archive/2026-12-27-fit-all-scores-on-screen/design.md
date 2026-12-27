# Design

## Context

Cards are about 124px tall in one column, and the action bar is fixed over the page. On a small iPhone in Safari the visible area is about 375×550px. The header and 141px action bar leave roughly 350px for cards, or about 64px for each of five rows.

A throwaway prototype was measured in Chromium with 10 players:

| Visible area | Cards fully visible | Card height |
|---|---|---|
| 375×550 | 10 | 64px |
| 320×568 | 10 | 65px |
| 393×660 | 10 | 84px |
| 375×667 | 10 | 85px |
| 667×375 (sideways) | 4, then scrolls | 64px |

At 375×550 the list still scrolled by a few pixels, so spacing needs a small trim.

## Goals / Non-Goals

**Goals:**
- Every total visible in portrait, with touch targets still at least 48px
- Larger cards when there is room

**Non-Goals:**
- Fitting 10 players sideways without scrolling
- Changing the setup or summary screens
- Sorting cards by score, or letting players choose a layout

## Decisions

### One column up to 4 players, two from 5
Four full-width cards fit at 375×550 at about 80px each. A fifth would shrink them to about 64px and leave wide, mostly empty cards. The player count cannot change during a game, so the layout never switches mid-game. Using two columns for every game was considered, but it makes small games harder to read for no benefit.

### Fill the space with CSS grid
The screen becomes a `h-dvh` flex column: header, card list, action bar. The list takes the remaining height and uses equal-height rows (`auto-rows-fr`) with a 56px minimum and a 160px maximum per card. If the rows cannot fit, the list scrolls. `dvh` follows Safari's toolbars as they appear and hide.

The action bar moves from `fixed` into this column. This removes the bottom padding that had to match the bar's height.

### A `compact` option on `PlayerCard`
`GameScreen` passes `compact` in two-column games. Compact cards show only the name and total, with a star before the leader's name. In both versions the button is described as "Leader" through `aria-describedby`, because its `aria-label` replaces its contents for screen readers. One component keeps the score animation and tap behaviour shared.

### Move the undo message to the header
Above the action bar, the message would hide the bottom row, possibly including the score that just changed. The header has no controls, so covering the "Pointer" title for 2 seconds costs nothing. The message stays on one line, shortening long names.

## Risks / Trade-offs

- [Two long names with the same start look alike on cards] → Order stays fixed, and the full name appears in the score sheet.
- [New players may not realise compact cards can be tapped] → The hint remains in games of up to 4 players, and cards keep their pressed effect.
- [Larger system text could make cards overflow] → Card height is a minimum, so the list scrolls instead of cutting off text.
- [jsdom cannot check layout] → Measure in a real browser at the sizes above.
