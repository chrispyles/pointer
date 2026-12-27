# Design

## Context

`PlayerCard` dispatched `UPDATE_SCORE` itself through its steppers, which tied cards to one input method. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- One input method that suits any card game
- Future input methods as drop-in replacements

**Non-Goals:**
- Building alternatives such as a score drum
- Remembering the last value entered

## Decisions

### Separate the card, the screen and the input method

```
PlayerCard.onScoreInput() → GameScreen.activePlayerId
                                   ↓
                         <ScoreInputSheet> (or a future alternative)
                                   ↓
                         dispatch UPDATE_SCORE with delta
```

`PlayerCard` only knows that score input will happen. `GameScreen` chooses the player and the input component. Every input component implements `ScoreInputProps` (`open`, `playerName`, `onSubmit(delta)`, `onCancel`), so a replacement is wired in `GameScreen` only.

### A custom numpad, not the system keyboard
A 3×4 grid keeps touch targets large (`min-h-14`) and gives the sign its own key.

```
[ 7 ] [ 8 ] [ 9 ]
[ 4 ] [ 5 ] [ 6 ]
[ 1 ] [ 2 ] [ 3 ]
[+/−] [ 0 ] [ ⌫ ]
```

### Digits and sign are stored separately
Local state is `{ digits: string; positive: boolean }`. The sign can change at any time without re-parsing, and is applied on submit. `GameScreen` gives the sheet a `key` based on the active player, so each opening starts empty.

### Always dark, coloured by sign
The sheet only appears over the dark game screen, so it uses `bg-zinc-900`. The value is emerald when positive, rose when negative and muted when empty.

### Copy the focus trap from `ConfirmSheet`
The two `useEffect` hooks are duplicated instead of extracted.

## Risks / Trade-offs

- [Duplicated focus-trap code can drift] → Extract a shared hook if more sheets are added.
- [Remounting through `key` discards the remembered focus target] → Known gap: focus is not returned to the player card when the sheet closes. See task 8.2.
