# Proposal

## Why

Pointer only runs on a development machine. It needs a public HTTPS address before anyone can use it at the table, install it on a phone or rely on it offline.

## What Changes

- The app is published to GitHub Pages at `https://chrispyles.io/pointer/`.
- Every push to `main` that passes the existing checks is published automatically. Pull requests are checked but never published.
- The app is built to run from `/pointer/` instead of the site root. The development address becomes `http://localhost:5173/pointer/`.
- The repository becomes public, which free GitHub Pages requires. **This exposes the code and its full history.**
- The automated Claude review skips pull requests from forks, which cannot use the repository's secrets.

## Capabilities

### New Capabilities
- `web-hosting`: where the app is available and how new versions reach players

### Modified Capabilities

None. `installable-app` already requires installing and offline use; this change makes both possible for real users.

## Impact

- `vite.config.ts`: base path and manifest addresses
- `.github/workflows/ci.yml`: publishing step
- `.github/workflows/claude-code-review.yml`: skip forks
- `README.md` and `CLAUDE.md`: address, publishing and local address
- Repository settings: visibility and Pages
- No changes to app code or dependencies
