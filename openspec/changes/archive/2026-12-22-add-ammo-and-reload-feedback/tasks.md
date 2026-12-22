## 1. HUD

- [x] 1.1 Reload progress in the weapon logic
  - Depends on: none
  - Scope: `src/logic/weapon.js`, `tests/weapon.test.js`
  - Verify: `npm test`
- [x] 1.2 Numeric ammo count, reload ring and new button images
  - Depends on: 1.1
  - Scope: `src/scenes/GameScene.js`, `public/assets/btn_*.png`
  - Verify: `npm test && npm run build`, then check in a browser at a landscape phone size
