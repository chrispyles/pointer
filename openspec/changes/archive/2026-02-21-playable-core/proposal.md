# Proposal

> Migrated from `prompts/milestone1.md`. The work was already implemented when this record was written.

## Why

Pointer needs a working game loop (setup, game, summary) that can be used in a real card game session.

## What Changes

- Setup screen: add and remove 2–10 named players, choose a score increment, and start the game once the list is valid.
- Game screen: scrollable player cards with totals, − and + steppers, a highlighted leader, and an End Game button that asks for confirmation.
- Summary screen: ranked final scores, a highlighted winner, Play Again and New Game.
- State is held in memory only. Persistence and score history are out of scope.

## Capabilities

### New Capabilities
- `player-setup`: building a valid player list before a game starts
- `scoreboard`: showing each player's running total and who is leading
- `score-entry`: changing a player's score during a game
- `game-flow`: moving between setup, game and summary, including replaying
- `mobile-interface`: touch, readability and overlay rules shared by every screen

### Modified Capabilities

None.

## Impact

- New Vite, React and TypeScript project with Tailwind CSS v4, ESLint and Prettier
- New code in `src/state/`, `src/components/{setup,game,summary,shared}/` and `src/App.tsx`
- No backend and no UI component library
