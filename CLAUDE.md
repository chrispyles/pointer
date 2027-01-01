# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Pointer** is a mobile-first PWA for tracking scores in card games (Hearts, Spades, Poker, etc.). It is fully client-side with no backend or authentication.

## Tech Stack

- **React 19** + **TypeScript** with **Vite** as the build tool
- **Tailwind CSS v4** for styling (utility-first, mobile-first)
- **React `useReducer` + Context API** for state management (no external state libraries)
- **`localStorage`** for persistence, handled in `GameProvider` (`src/state/GameContext.tsx`)
- **`vite-plugin-pwa`** for service worker + web manifest generation
- **Jest** + **Babel** + **React Testing Library** for testing
- **ESLint** + **Prettier** for linting/formatting
- No UI component library — all components are hand-built

## Commands

```bash
npm run dev        # Start Vite development server
npm run build      # Production build
npm run preview    # Preview production build locally
npm run test       # Run Jest once; add `-- --watch` for watch mode
npm run test:run   # Run Jest once (CI mode)
npm run coverage   # Run Jest with coverage and enforce thresholds
npm run test -- src/path/to/file.test.tsx  # Run a single test file
npm run lint       # ESLint
npm run format     # Prettier
npm run format:check  # Check formatting without writing
```

CI (`.github/workflows/ci.yml`) runs lint, the formatting check, coverage and the build on every pull request. Pushes to `main` that pass are published to https://chrispyles.io/pointer/.

The app is served from `/pointer/`, set by `base` in `vite.config.ts`, in development too. Do not hardcode addresses that start at the site root; in components, use `import.meta.env.BASE_URL`.

## Architecture

### Screens

Three top-level screens managed via state (no router needed):

1. **Setup Screen** — Add/remove named players (2–10), validate before starting
2. **Game Screen** — Stacked player cards; tap a card to open the score numpad sheet
3. **Summary Screen** — Ranked final scores, winner highlight, Play Again / New Game options

### State Management

Game state lives in a single reducer (`src/state/gameReducer.ts`) consumed via Context. State holds the phase, players, scores, score history and whether the lowest score wins. `GameProvider` loads saved state from `localStorage` and saves on every change; components read it with `useGame()`. `App.tsx` shows the resume prompt on load.

Key reducer actions: `ADD_PLAYER`, `REMOVE_PLAYER`, `MOVE_PLAYER`, `SET_LOWEST_WINS`, `UPDATE_SCORE`, `UNDO_SCORE`, `START_GAME`, `END_GAME`, `PLAY_AGAIN`, `NEW_GAME`.

### Score Input

Tapping a player card opens a bottom sheet (`ScoreInputSheet`) with a 3×4 numpad. Players type a signed delta (e.g. `+13` or `−5`) and confirm. Future input methods implement the `ScoreInputProps` interface (`src/components/shared/ScoreInputProps.ts`) and are wired in `GameScreen` only.

### Component Conventions

- All interactive elements must have a minimum 48×48px touch target
- Destructive actions (End Game) require a confirmation bottom sheet before execution
- `ScoreInputSheet` always renders dark (`bg-zinc-900`) as it appears over the game screen

### Icons

- When `public/icon.svg` or `public/apple-touch-icon.png` changes, bump `?v=` on both icon links in `index.html` and update the version and hashes in `src/test/icons.test.ts`. The test fails if an icon changes without this
- Never update the hashes alone to make the test pass; the version must go up too
- `public/icon.svg` is the source design. Regenerate every PNG from it. The apple touch icon is 180×180 with square corners and no transparency
- iOS copies the icon when the app is added to the home screen, so users may still need to remove and re-add it

### Styling

- System font stack only — no web fonts
- Dark mode via `prefers-color-scheme`; game screen defaults to dark
- Minimum 4.5:1 contrast ratio for all text

## Planning

- `openspec/specs/` is the source of truth for behaviour. Read the relevant spec before changing a feature.
- Plan behaviour changes as an OpenSpec change in `openspec/changes/` before writing code, and archive it once built.
- Past milestones are in `openspec/changes/archive/`. Unchecked items in their `tasks.md` files were not met or not confirmed at the time; later changes may have fixed them.

## Testing

**Every new file must have a corresponding test file.** This is a hard requirement — do not skip tests for new components, hooks, or state logic.

### Rules

- **New component** (`Foo.tsx`) → `Foo.test.tsx` in the same directory
- **New state file** (`reducer.ts`) → `reducer.test.ts` in the same directory
- **New shared utility** → test file alongside it
- Tests live colocated with the source, not in a separate `__tests__` folder

### Test helpers

- `src/test/setup.ts` — imports `@testing-library/jest-dom` matchers
- `src/test/renderWithGame.tsx` — provides `renderWithGame(ui, state?)` and `buildState(...actions)` for seeding state without touching the UI

### What to test

- **Reducers**: every action, including edge cases and immutability
- **Components**: rendering, user interactions (click, keyboard), prop variations
- **Shared sheets/overlays**: open/closed state, submit/cancel paths, Escape key, backdrop click

### Running tests

```bash
npm run test:run          # Single run (use in CI and before committing)
npm run test -- --watch   # Watch mode during development
npm run test -- Foo       # Run only tests matching "Foo"
```

### Scope

Tests focus on **behaviour** (what the user sees and does), not implementation details. Prefer `getByRole` and `getByText` over `getByTestId`. Avoid testing CSS class names or internal state directly.

## Workflow

After completing each item in a change's `tasks.md`, create a git commit for that item before moving on to the next one.

## Key Design Decisions

- No UI component library to keep bundle size minimal
- No router — screen navigation is pure state (`phase` field in reducer)
- Score entry uses a signed delta numpad sheet; keyboard is only acceptable for player name input
- `localStorage` is the only persistence layer; no sync or accounts in v1
- Jest + Babel is the test stack; keep it rather than switching to Vitest
- `node_modules` is shared between macOS and the Linux sandbox and holds native packages for both. Running `npm ci` on one side can remove the other's. If Vite or esbuild crashes with a segmentation fault or illegal instruction, compare the native packages with a clean install elsewhere; the ARM64 sandbox itself is supported
