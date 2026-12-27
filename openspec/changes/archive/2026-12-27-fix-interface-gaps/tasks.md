# Tasks

## 1. Protect the saved game

- [x] 1.1 Add `onDismiss` to `ConfirmSheet`, defaulting to `onCancel`; verify tests cover backdrop and Escape with and without it
- [x] 1.2 Pass the resume handler as `onDismiss` in `App.tsx`; verify a new `src/App.test.tsx` covers Resume, Start fresh, backdrop, Escape and no prompt on a new setup

## 2. Undo message and button sizes

- [x] 2.1 Render `Toast` inside the action bar, positioned above its top edge; verify the existing undo and `Toast` tests pass
- [x] 2.2 Raise Undo, History and the close-history button to at least 48×48px and increase the player list's bottom padding to 160px; verify no `min-h-10` remains in `src/`

## 3. Focus after scoring

- [x] 3.1 Reset `ScoreInputSheet` when it opens and remove the `key` in `GameScreen`; verify tests show it reopens empty and positive after both submit and cancel
- [x] 3.2 Verify a `GameScreen` test shows focus returning to the player card after Done, Cancel and Escape

## 4. Contrast

- [x] 4.1 Apply the colours from design.md to the setup, game and summary screens and the score and history sheets; verify by calculating every text and background pair at 4.5:1 or higher

## 5. Integration

- [x] 5.1 Verify `npm run test:run`, `npm run lint` and `npx tsc -b` all pass
- [x] 5.2 Check in a browser at 375px, in light and dark mode, that the undo message clears the buttons, the last card can be scrolled fully into view, and text is readable
