## Context

Empty repository. The game must run from static hosting (GitHub Pages) in mobile browsers, landscape.

## Goals / Non-Goals

**Goals:** playable sniper loop on a phone; rules testable without a browser; art replaceable file by file.

**Non-Goals:** multiplayer, accounts, leaderboards, bullet physics (drop, wind), tree cover blocking shots, audio files.

## Decisions

- **Pure logic modules in `src/logic/`** (hit test, scoring, weapon, boar behaviour, level config, session). Phaser scenes only render and forward input. This keeps the rules under Vitest with no DOM.
- **Aim point is a world coordinate**; the camera follows it and the crosshair is drawn where the aim point lands on screen. A fixed centre crosshair could not reach the world edges.
- **Two cameras**: a zooming world camera and a fixed UI camera, so the HUD and scope overlay do not scale with the scope.
- **Asset list is injected at build time** (`vite.config.js` reads `public/assets/`), so missing images produce placeholders instead of 404 requests.
- **Scale mode EXPAND** on a 1280×720 base so tall phones are filled rather than letterboxed.
- **Sound is synthesised with WebAudio**; no audio files.

## Risks / Trade-offs

- AI-generated boars may not match the hit shapes exactly → hit shapes are proportions of the sprite box and live in one module.
- A new image needs a dev-server restart to be picked up → documented in the README.
