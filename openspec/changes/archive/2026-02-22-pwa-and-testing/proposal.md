# Proposal

> Migrated from Milestone 3 of `spec.md`. The work was already implemented when this record was written, apart from the unchecked items in tasks.md.

## Why

Players should be able to keep Pointer on their home screen and use it without a connection. The scoring logic also needs tests so later changes do not break it.

## What Changes

- Web manifest and icons, so the app can be installed.
- A service worker that caches the app's files for offline use.
- A component and state test suite, with at least 80% coverage enforced on state logic.
- An accessibility pass over labels, focus and page metadata.

## Capabilities

### New Capabilities
- `installable-app`: installing Pointer on a device and using it offline

### Modified Capabilities

None. Accessibility rules already live in `mobile-interface`.

## Impact

- `vite.config.ts`, `index.html` and `public/`: manifest, service worker and icons
- `jest.config.cjs`: coverage thresholds
- New development dependency: `vite-plugin-pwa`

## Ideas in spec.md that were never built

These are recorded for reference and are not requirements:

- An in-app "Add to Home Screen" prompt; installing relies on the browser's own menu
- Swipe left on the setup screen to reveal a delete button, and confirmation before deleting a player
- Renaming a player by tapping their name during a game
- Undoing the last score of a chosen player; undo reverses the latest change overall
- A limit of 4 player cards visible without scrolling

The configurable increment, steppers and long-press were replaced by `signed-delta-numpad`.
