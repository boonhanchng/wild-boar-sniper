## 1. Full-screen play

- [x] 1.1 Decide when to show the home-screen hint
  - Depends on: none
  - Scope: `src/logic/display.js`, `tests/display.test.js`
  - Verify: `npm test`
- [x] 1.2 Manifest, icons, full screen on start and the title hint
  - Depends on: 1.1
  - Scope: `index.html`, `public/manifest.webmanifest`, `public/icons/**`, `src/scenes/TitleScene.js`, `src/scenes/ui.js`, `README.md`
  - Verify: `npm test && npm run build`, then check in a browser at a landscape phone size
