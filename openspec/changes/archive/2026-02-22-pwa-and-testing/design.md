# Design

## Context

The app is static files with no backend, so everything it needs can be cached. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Offline support with little custom code
- Fast tests that run in the development sandbox

**Non-Goals:**
- Background sync or push notifications
- Browser-level end-to-end tests

## Decisions

### Generate the service worker with `vite-plugin-pwa`
The plugin builds the manifest and a Workbox worker that precaches JS, CSS, HTML and images. A handwritten worker would need its own cache versioning. `registerType: 'autoUpdate'` installs new versions without asking.

### Jest and Babel instead of Vitest
`spec.md` called for Vitest. Its esbuild binary does not run in the ARM64 sandbox, so the suite uses Jest, Babel and React Testing Library.

### Enforce coverage on state logic only
The 80% threshold applies to `src/state/`, where a mistake would corrupt scores.

## Risks / Trade-offs

- [The production build cannot run in the sandbox] → Check offline use and Lighthouse on another machine or in CI.
- [`App.tsx` has no tests] → The resume prompt is not covered by the suite.
