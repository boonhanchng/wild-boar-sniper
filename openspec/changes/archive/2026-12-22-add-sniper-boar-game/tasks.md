## 1. Project setup

- [x] 1.1 Scaffold Vite + Phaser + Vitest
  - Depends on: none
  - Scope: `package.json`, `package-lock.json`, `vite.config.js`, `index.html`, `.gitignore`
  - Verify: `npm test && npm run build`

## 2. Game logic (TDD)

- [x] 2.1 Hit classification
  - Depends on: 1.1
  - Scope: `src/logic/hit.js`, `tests/hit.test.js`
  - Verify: `npm test`
- [x] 2.2 Damage and scoring
  - Depends on: 2.1
  - Scope: `src/logic/scoring.js`, `tests/scoring.test.js`
  - Verify: `npm test`
- [x] 2.3 Weapon
  - Depends on: 1.1
  - Scope: `src/logic/weapon.js`, `tests/weapon.test.js`
  - Verify: `npm test`
- [x] 2.4 Boar behaviour
  - Depends on: 1.1
  - Scope: `src/logic/boar.js`, `tests/boar.test.js`
  - Verify: `npm test`
- [x] 2.5 Levels, session and best score
  - Depends on: 1.1
  - Scope: `src/logic/level.js`, `src/logic/session.js`, `src/logic/best.js`, `tests/level.test.js`, `tests/session.test.js`, `tests/best.test.js`
  - Verify: `npm test`

- [x] 2.6 Walk-cycle frame selection
  - Depends on: 1.1
  - Scope: `src/logic/frames.js`, `tests/frames.test.js`
  - Verify: `npm test`

## 3. Game

- [x] 3.1 Asset loading with placeholder art
  - Depends on: 1.1
  - Scope: `src/assets.js`, `src/placeholders.js`, `src/scenes/BootScene.js`, `public/assets/**`
  - Verify: `npm run build`
- [x] 3.2 Title, game and result scenes with touch controls, scope, HUD and sound
  - Depends on: 2.1, 2.2, 2.3, 2.4, 2.5, 3.1
  - Scope: `src/main.js`, `src/audio.js`, `src/scenes/**`, `index.html`
  - Verify: `npm test && npm run build`, then drive it in a browser at a landscape phone size

## 4. Deployment

- [x] 4.1 GitHub Pages workflow and README
  - Depends on: 1.1
  - Scope: `.github/workflows/deploy.yml`, `README.md`
  - Verify: `npm run build`
