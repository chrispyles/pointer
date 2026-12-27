# Proposal

> Migrated from `prompts/milestone-score-input.md`. The work was already implemented when this record was written.

## Why

Card games score very differently: Hearts uses 1–26 a round, Spades uses multiples of 10, and Poker uses arbitrary chip counts. A fixed increment takes too many taps for large scores and adds a setup step.

## What Changes

- Tapping a player card opens a numpad sheet for typing a signed round score such as `+13` or `−5`.
- **BREAKING**: the − and + steppers are removed from player cards.
- **BREAKING**: the score increment and its setup control are removed.
- Score input sits behind a shared interface so other input methods can replace the numpad later.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `score-entry`: numpad entry replaces the steppers
- `player-setup`: the increment choice is removed

## Impact

- `src/state/types.ts` and `src/state/gameReducer.ts`: remove `increment` and `SET_INCREMENT`
- `src/components/setup/SetupScreen.tsx`: remove the increment selector
- `src/components/game/{PlayerCard,GameScreen}.tsx`: open the sheet and submit the score
- New `src/components/shared/ScoreInputProps.ts` and `ScoreInputSheet.tsx`
