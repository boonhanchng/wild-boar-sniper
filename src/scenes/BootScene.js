import * as Phaser from 'phaser';
import { ASSETS, WALK, hasAsset } from '../assets.js';
import { createAimTextures, createPlaceholder } from '../placeholders.js';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  preload() {
    for (const key of Object.keys(ASSETS)) {
      if (hasAsset(key)) this.load.image(key, `assets/${key}.png`);
    }
    // Optional extra walk frames beyond the two base ones.
    for (const key of [...WALK.boar, ...WALK.king]) {
      if (!(key in ASSETS)) this.load.image(key, `assets/${key}.png`);
    }
  }

  create() {
    for (const key of Object.keys(ASSETS)) {
      // Also covers a provided file that failed to load.
      if (!this.textures.exists(key)) createPlaceholder(this.textures, key);
    }
    createAimTextures(this.textures);
    this.scene.start('Title');
  }
}
