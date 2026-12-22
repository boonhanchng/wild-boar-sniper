import * as Phaser from 'phaser';
import { BootScene } from './scenes/BootScene.js';
import { GameScene } from './scenes/GameScene.js';
import { ResultScene } from './scenes/ResultScene.js';
import { TitleScene } from './scenes/TitleScene.js';

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#0d130d',
  scale: {
    mode: Phaser.Scale.EXPAND,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 1280,
    height: 720,
  },
  // One finger aims while another presses a button.
  input: { activePointers: 3 },
  scene: [BootScene, TitleScene, GameScene, ResultScene],
});

// Lets the game be driven from the browser console while developing.
if (import.meta.env.DEV) window.__game = game;
