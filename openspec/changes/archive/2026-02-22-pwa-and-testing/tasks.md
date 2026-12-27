# Tasks

Converted from Milestone 3 of `spec.md`. Boxes were checked against the current code and test suite on 2026-12-27. Unchecked items were not met or could not be confirmed.

## 1. PWA setup

- [x] 1.1 Add a web manifest with name, icons and theme colour, defined in `vite.config.ts`
- [x] 1.2 Configure a service worker that precaches all static assets
- [ ] 1.3 Verify installing and offline use — **open:** not confirmed; needs a production build and a browser
- [ ] 1.4 Add an "Add to Home Screen" prompt — **open:** not built; the browser's own menu is the only route

## 2. Test suite

- [x] 2.1 Test the state reducer, including score updates and undo
- [x] 2.2 Test setup validation, score entry and summary ranking
- [x] 2.3 Enforce at least 80% coverage on `src/state/` in `jest.config.cjs`; `npm run coverage` passes

## 3. Accessibility and performance

- [x] 3.1 Add ARIA labels to icon-only buttons
- [x] 3.2 Trap focus in every bottom sheet
- [ ] 3.3 Return focus when a sheet closes — **open:** fails for the score sheet; see `signed-delta-numpad` task 8.2
- [ ] 3.4 Score at least 90 in Lighthouse for performance and accessibility — **open:** not confirmed; needs a production build and a browser
