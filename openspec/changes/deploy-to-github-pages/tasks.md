# Tasks

## 1. Build for the subfolder

- [ ] 1.1 Set the base path to `/pointer/` and remove the fixed manifest `start_url` and `scope`; verify the built manifest has both as `/pointer/` and that no asset address starts at the site root
- [ ] 1.2 Verify in Chromium that the build served at `/pointer/` loads without missing files, can be installed, and plays a full game offline
- [ ] 1.3 Verify in Chromium that after a second build replaces the first, the new version runs by the second opening and a saved game can be resumed

## 2. Publishing

- [ ] 2.1 Upload the checked build on pushes to `main`, add the `deploy` job, and limit run cancelling to pull requests; verify on the pull request that checks pass and `deploy` is skipped
- [ ] 2.2 Skip the Claude review for pull requests from forks; verify it still runs on this pull request
- [ ] 2.3 Add the address and publishing steps to `README.md`, and the base path to `CLAUDE.md`; verify the documented local address loads

## 3. Go live

- [ ] 3.1 Repeat the secret scan on everything GitHub holds, including workflow logs; verify nothing sensitive is found
- [ ] 3.2 Make the repository public, after the owner confirms; verify GitHub reports it as public
- [ ] 3.3 Enable Pages with GitHub Actions as the source; verify GitHub reports the expected address
- [ ] 3.4 Merge, then verify the `deploy` job passes and `https://chrispyles.io/pointer/` loads and plays a game offline in Chromium

## Workflow follow-up

- Install the app from the address on a real phone and open it from the home screen.
- Archive the change.
