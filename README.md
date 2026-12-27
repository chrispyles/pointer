# Pointer

Pointer keeps score for card games such as Hearts, Spades and Poker. It is built for one-handed use on a phone, runs entirely in the browser, and needs no account.

## Features

- 2–10 named players
- An on-screen numpad for each round's score, positive or negative
- Undo, plus a history of every score with running totals
- Games saved on your device, so a refresh does not lose them
- Ranked final scores, with the option to replay with the same players
- Light and dark mode
- Set up to be installed on a phone and used offline

## Development

You need Node.js 24 and npm.

```bash
npm ci
npm run dev
```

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

## How it is built

React and TypeScript, built with Vite and styled with Tailwind CSS. Game state lives in one reducer and is saved to `localStorage`. There is no backend.

| Path | Contents |
|---|---|
| `src/state/` | Reducer, types, and saving and loading |
| `src/components/` | Setup, game and summary screens, plus shared sheets |
| `openspec/specs/` | What the app should do |
| `openspec/changes/` | Planned and past changes |

Changes in behaviour are planned with [OpenSpec](https://github.com/Fission-AI/OpenSpec) before they are built. See `CLAUDE.md` for coding and testing conventions.
