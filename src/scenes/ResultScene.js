import * as Phaser from 'phaser';
import { saveBest } from '../logic/best.js';
import { cover, label, restartOnResize, textButton } from './ui.js';

export class ResultScene extends Phaser.Scene {
  constructor() {
    super('Result');
  }

  create(data) {
    const { width, height } = this.scale;
    cover(this, 'bg_far');
    this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.55);

    const best = saveBest(window.localStorage, data.score);

    if (data.won) {
      label(this, width / 2, height * 0.2, `第 ${data.level} 关 完成！`, 76, '#b9f27c');
      label(this, width / 2, height * 0.38, `时间奖励 +${data.timeBonus}`, 34);
    } else {
      label(this, width / 2, height * 0.2, '时间到！', 76, '#ff8a7a');
      label(this, width / 2, height * 0.38, `第 ${data.level} 关 · 打中 ${data.kills}/${data.target}`, 34);
    }
    label(this, width / 2, height * 0.5, `分数 ${data.score}`, 52, '#fff3c4');
    label(this, width / 2, height * 0.61, `最高分 ${best}`, 28, '#f1c453');

    if (data.won) {
      textButton(this, width / 2, height * 0.8, '下一关', () =>
        this.scene.start('Game', { level: data.level + 1, score: data.score }),
      );
    } else {
      textButton(this, width / 2 - 170, height * 0.8, '再来一次', () =>
        this.scene.start('Game', { level: 1, score: 0 }),
      );
      textButton(this, width / 2 + 170, height * 0.8, '回主页', () => this.scene.start('Title'));
    }

    restartOnResize(this, data);
  }
}
