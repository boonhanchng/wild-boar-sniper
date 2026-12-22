## Why

We want a boar-hunting sniper game that anyone can open on a phone browser from a GitHub Pages link, with no install.

## What Changes

- Add a landscape sniper game built with Phaser 3 and Vite: pan to aim across a wide forest clearing, scope in, fire, reload.
- Add boars that walk, graze and flee, a tougher boar king, head/body hit scoring, timed levels and a locally stored best score.
- Add optional image assets in `public/assets/`; any missing asset falls back to a code-drawn placeholder.
- Add a GitHub Actions workflow that tests, builds and publishes to GitHub Pages at `/wild-boar-sniper/`.

## Capabilities

### New Capabilities

- `gameplay`: boars, hits, scoring, weapon, levels and best score.
- `controls`: touch aiming, scope, on-screen buttons, landscape handling.
- `assets`: optional image assets with placeholder fallback.
- `deployment`: build and GitHub Pages publishing.

### Modified Capabilities

None.

## Impact

- New dependencies: `phaser` (runtime, chosen by the user as the engine), `vite` (build), `vitest` (tests). Nothing existed before, so no alternative was already present.
- No backend, no database, no personal data. The only stored value is the best score in the browser's `localStorage`.
- Performance: one 2560×720 scene with at most 9 boars; placeholder textures are generated once at boot.
