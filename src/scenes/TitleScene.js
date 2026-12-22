import * as Phaser from 'phaser';
import { loadBest } from '../logic/best.js';
import { cover, label, restartOnResize, textButton } from './ui.js';

export class TitleScene extends Phaser.Scene {
  constructor() {
    super('Title');
  }

  create() {
    const { width, height } = this.scale;
    cover(this, 'title');
    this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.25);

    label(this, width / 2, height * 0.24, '野猪狙击手', 96, '#fff3c4');
    label(this, width / 2, height * 0.43, '拖动瞄准 · 开镜放大 · 打头分更高', 30);
    textButton(this, width / 2, height * 0.64, '开始狩猎', () =>
      this.scene.start('Game', { level: 1, score: 0 }),
    );

    const best = loadBest(window.localStorage);
    if (best > 0) label(this, width / 2, height * 0.84, `最高分 ${best}`, 32, '#f1c453');

    restartOnResize(this);
  }
}
