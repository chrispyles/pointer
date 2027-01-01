# Pointer

Pointer keeps score for card games such as Hearts, Spades and Poker. It is built for one-handed use on a phone, runs entirely in the browser, and needs no account.

**Use it at [chrispyles.io/pointer](https://chrispyles.io/pointer/).** On a phone, use your browser's "Add to Home Screen" option to install it.

## Features

- 2–10 named players, in any order you like, even during a game
- Highest or lowest score wins, and you can switch during a game
- An on-screen numpad for each round's score, positive or negative
- Undo, plus a history of every score with running totals
- Games saved on your device, so a refresh does not lose them
- Ranked final scores, with the option to replay with the same players
- Light and dark mode
- Installs on a phone and works offline

## Development

You need Node.js 24 and npm.

```bash
npm ci
npm run dev
```

Then open http://localhost:5173/pointer/. The app runs from `/pointer/` everywhere, to match its public address.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Check types and build for production |
| `npm run preview` | Serve the production build locally |
| `npm run test:run` | Run the tests once |
| `npm run coverage` | Run the tests and enforce coverage limits |
| `npm run lint` | Run ESLint |
| `npm run format` | Format the source with Prettier |
| `npm run format:check` | Check formatting without changing files |

GitHub Actions runs linting, the formatting check, tests with coverage, and the build on every pull request.

## Publishing

Every push to `main` that passes those checks is published to GitHub Pages. To undo a release, revert its commit on `main`.

## How it is built

React and TypeScript, built with Vite and styled with Tailwind CSS. Game state lives in one reducer and is saved to `localStorage`. There is no backend.

| Path | Contents |
|---|---|
| `src/state/` | Reducer, types, and saving and loading |
| `src/components/` | Setup, game and summary screens, plus shared sheets |
| `openspec/specs/` | What the app should do |
| `openspec/changes/` | Planned and past changes |

Changes in behaviour are planned with [OpenSpec](https://github.com/Fission-AI/OpenSpec) before they are built. See `CLAUDE.md` for coding and testing conventions.
