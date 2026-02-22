# Card Game Score Tracker — Specification

## Requirements

### Functional Requirements

- Support 2–10 players per game
- Players must be named before a game starts
- Scores can be updated via touch controls only — no keyboard required for score entry
- Score increments are configurable per game (e.g. 1, 5, 10, 25, 50, 100)
- The last score action for any player can be undone
- Game state persists across page refreshes via `localStorage`
- A completed game shows a ranked summary screen
- Users can start a new game or replay with the same players after a game ends

### Non-Functional Requirements

- Mobile-first: optimized for single-hand use on phones (375px minimum viewport)
- All touch targets are at least 48×48px
- No backend or authentication — fully client-side
- Fast initial load: no unnecessary dependencies
- Installable as a PWA (home screen icon, offline support)

### Out of Scope (v1)

- Multi-device sync
- User accounts
- Game templates or rule sets
- Multiplayer / networked play

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Language | TypeScript | Type safety across state, components, and data models |
| Framework | React 18 | Component model fits player card UI; large ecosystem |
| Build tool | Vite | Fast dev server, first-class TS support |
| Styling | Tailwind CSS v4 | Utility-first, mobile-first, no runtime cost |
| State management | React `useReducer` + Context | Predictable game state transitions without extra dependencies |
| Persistence | `localStorage` via a custom hook | Zero-dependency, sufficient for single-device use |
| PWA | `vite-plugin-pwa` | Service worker + manifest generation |
| Testing | Vitest + React Testing Library | Co-located with Vite, fast unit and component tests |
| Linting | ESLint + Prettier | Consistent code style |

No UI component library — all components are hand-built to keep bundle size minimal and maintain full design control.

---

## Design Guidelines

### Layout

- Single-column vertical layout; no horizontal scrolling
- Primary actions (Start Game, End Game, Undo) anchored to the bottom of the screen within thumb reach
- Player cards stack vertically and scroll; a maximum of 4 cards are visible without scrolling on a 375px viewport

### Touch & Interaction

- Minimum touch target: 48×48px for all interactive elements
- Stepper buttons (+/−) are the primary score input — large, high-contrast, placed symmetrically on each player card
- Long-press on a stepper applies a larger increment (5× the current step)
- Swipe left on a player card in the setup screen to reveal a delete button
- Tap on player name in game screen to rename inline (uses keyboard — acceptable since it is not score entry)

### Typography & Color

- System font stack (`-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`) — no web font load
- Base font size: 16px (no zoom trigger on iOS)
- High contrast: minimum 4.5:1 ratio for all text
- Support light and dark mode via `prefers-color-scheme`; dark mode is the default on game screen to reduce eye strain during play

### Feedback

- Score changes animate briefly (slide + fade) so users can confirm a tap registered
- Undo shows a brief toast notification confirming what was reverted
- Destructive actions (End Game, Delete Player) require a confirmation bottom sheet before proceeding

### Visual Hierarchy

- Current leader's card is subtly highlighted (accent border)

---

## Milestones

### Milestone 1 — Playable Core

**Goal:** A working game loop from setup to summary, usable in a real card game session.

- Project scaffolding: Vite + React + TypeScript + Tailwind + ESLint/Prettier
- **Setup screen**
  - Add up to 10 named players
  - Remove players
  - Validate: 2+ players and all names non-empty before starting
- **Game screen**
  - Player cards showing name and current score
  - +/− stepper buttons with default increment of 1
  - "End Game" button with confirmation
- **Summary screen**
  - Final scores ranked
  - Winner highlighted
  - "Play Again" (same players, reset scores) and "New Game" buttons
- Game state held in memory (no persistence yet)

---

### Milestone 2 — Polish & Persistence

**Goal:** A complete, polished experience that survives real-world use.

- **Configurable increment** — settings control per game (choose step: 1, 5, 10, 25, 50, 100)
- **Long-press** on stepper for 5× step increment
- **Undo** last score action per player (toast confirmation)
- **localStorage persistence** — auto-save on every state change via custom `useGameState` hook; restore on load with a "Resume Game?" prompt
- **Leader highlight** on player card
- **Animations** on score change (CSS transition)
- **Dark mode** support

---

### Milestone 3 — PWA & Testing

**Goal:** Installable, reliable, and tested.

- **PWA setup** via `vite-plugin-pwa`
  - Web manifest (name, icons, theme color)
  - Service worker with offline caching of all static assets
  - "Add to Home Screen" install prompt
- **Vitest + React Testing Library** test suite
  - Unit tests: game state reducer (score updates, undo)
  - Component tests: Setup screen validation, player card stepper interactions, summary screen ranking
  - Target: ≥ 80% coverage on state logic
- **Accessibility audit**
  - ARIA labels on all icon-only buttons
  - Focus management in modals and bottom sheets
  - Keyboard navigable (even though touch is primary)
- Production build optimization and Lighthouse score target: ≥ 90 on Performance, Accessibility, and PWA categories
