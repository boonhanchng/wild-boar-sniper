## Why

Five small bullet icons were hard to read over the foreground art, and nothing showed how long a reload had left.

## What Changes

- Show the rounds left as a number (`3/5`) beside the weapon buttons instead of a row of icons at the bottom left.
- Sweep a progress ring around the reload button while the rifle reloads.
- Redraw the fire, scope and reload buttons as flat white icons on a translucent disc: a bullet for fire, a reticle for scope.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `controls`: adds ammo and reload feedback.

## Impact

HUD only (`src/scenes/GameScene.js`, `src/logic/weapon.js`, button images). No rule changes.
