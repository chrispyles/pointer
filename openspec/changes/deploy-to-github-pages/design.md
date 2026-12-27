# Design

## Context

`chrispyles.github.io` uses the custom domain `chrispyles.io`, so this project's Pages site is expected at `chrispyles.io/pointer/`. The app is currently built for the site root, and its manifest fixes `start_url` and `scope` to `/`.

A throwaway build with the base path changed was tested in Chromium at `/pointer/`. No files were missing, the service worker's scope was `/pointer/`, the manifest had no errors, and a full game could be played offline.

## Goals / Non-Goals

**Goals:**
- Publishing with no manual steps and no stored credentials
- The same paths in development and production

**Non-Goals:**
- Preview sites for pull requests
- A separate domain for Pointer
- Choosing a software licence

## Decisions

### Set `base: '/pointer/'` for every build
Vite rewrites asset and icon addresses from `base`. Removing `start_url` and `scope` from the manifest lets the PWA plugin derive both from it, so there is one value to change if the address moves. Setting the base only in CI was rejected because path mistakes would then appear only after publishing.

### Publish from the existing CI workflow
The `check` job uploads its build on pushes to `main`, and a `deploy` job that needs `check` publishes it. The published files are the ones that were checked. A separate workflow would build twice and need extra wiring to wait for the checks. A `gh-pages` branch was rejected because it stores built files in git.

Only `deploy` gets `pages: write` and `id-token: write`. The workflow keeps read-only access otherwise.

### Do not cancel runs on `main`
CI currently cancels an older run when a new one starts, which could interrupt publishing. Cancelling will apply to pull requests only.

### Go public before merging
Publishing fails until Pages is enabled, and free Pages needs a public repository. The order is: make the repository public, enable Pages with "GitHub Actions" as the source, then merge.

All 49 commits on GitHub, including those from past pull requests, were scanned before planning. No credentials, home-folder paths or personal email addresses were found. The only repository secret is the Claude token, which GitHub does not give to workflows started by forks.

## Risks / Trade-offs

- [The browser checks for a new version a few seconds after loading, so a very short visit does not fetch it] → Accepted: the next longer visit does, and asking players to reload mid-game would be worse.
- [Going public cannot be fully undone, because others can copy the code] → Scan again just before the switch, and make it only with the owner's explicit confirmation.
- [Past workflow logs become public] → Check them for sensitive output before the switch.
- [Strangers could mention `@claude` in issues] → The Claude action only responds to people with write access by default; keep that default.
- [Local `jj` snapshots contain a personal email address] → They are not on GitHub. Push named branches only, never `--mirror`.
- [Pointer shares browser storage with the rest of `chrispyles.io`] → Its storage key is specific to the app, and the domain has one owner.

## Migration Plan

1. Merge order is described above. The first publish happens on merge.
2. To roll back, revert the commit on `main`; the reverted version is published automatically.
3. To take the site down, disable Pages in the repository settings. Installed copies keep working offline.
