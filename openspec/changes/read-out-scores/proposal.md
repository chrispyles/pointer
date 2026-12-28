# Proposal

## Why

An accessibility check of the live site found two problems. Screen readers announce a player card as "Enter score for Alice" without her total, so someone who cannot see the screen cannot follow the game. The setup and summary screens also have no main landmark, which screen reader users rely on to jump to the content.

## What Changes

- A player card is announced with the player's name, total and whether they lead, followed by what tapping it does: "Alice, 13, Leader. Tap to score".
- Setup and summary mark their content as the main landmark, as the game screen already does.
- Nothing changes visually.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `scoreboard`: player cards announce their total and leader status
- `mobile-interface`: every screen has one main landmark

## Impact

- `src/components/game/PlayerCard.tsx`, `src/components/setup/SetupScreen.tsx`, `src/components/summary/SummaryScreen.tsx` and their tests
- Tests that find a card by its old label
