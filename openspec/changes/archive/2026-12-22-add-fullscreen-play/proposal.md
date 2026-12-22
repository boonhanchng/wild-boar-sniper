## Why

On a phone the browser's address bar takes a large share of a landscape screen, leaving the game small.

## What Changes

- Add a web app manifest and icons so the game can be added to the home screen and launched full screen with no browser bars (the only way to lose the address bar on iPhone Safari, which does not let a page hide it).
- Enter full screen and lock landscape when the player starts a hunt, on browsers that allow it (Android Chrome and desktop).
- Show a hint on the title screen telling the player to add the game to the home screen when the page can do neither.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `controls`: adds full-screen play.

## Impact

`index.html`, `public/manifest.webmanifest`, icon images, the title scene, one small logic module. No new dependencies.
