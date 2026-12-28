# Proposal

## Why

Opened from an iPhone home screen in dark mode, Pointer shows a white bar at the top. The app never sets a background on the page itself, only on each screen. Developers report that iOS 26 ignores `theme-color` in home-screen apps and colours the status bar area from the page background, which defaults to white.

## What Changes

- The page background matches the current screen: white or black on setup and summary, always black during a game.
- The page declares that it supports light and dark, so it is not white while loading in dark mode.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `mobile-interface`: the page background behind each screen matches that screen

## Impact

- `index.html`, `src/index.css`, `src/components/game/GameScreen.tsx`
- No changes to layout, saved data, the manifest or dependencies
- The status bar itself is drawn by iOS, so the result can only be confirmed on an iPhone
