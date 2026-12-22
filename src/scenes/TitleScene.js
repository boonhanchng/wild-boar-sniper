import * as Phaser from 'phaser';
import { loadBest } from '../logic/best.js';
import { needsInstallHint } from '../logic/display.js';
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
    textButton(this, width / 2, height * 0.64, '开始狩猎', () => {
      this.enterFullscreen();
      this.scene.start('Game', { level: 1, score: 0 });
    });

    const best = loadBest(window.localStorage);
    if (best > 0) label(this, width / 2, height * 0.84, `最高分 ${best}`, 32, '#f1c453');

    const standalone =
      window.navigator.standalone === true ||
      window.matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches;
    if (needsInstallHint({ standalone, fullscreenAvailable: this.scale.fullscreen.available })) {
      label(this, width / 2, height * 0.94, '想全屏玩？点浏览器的分享按钮 → 添加到主屏幕', 22, '#e8e4d0');
    }

    restartOnResize(this);
  }

  /** Hides the browser bars and holds landscape where the browser lets a page do that. */
  enterFullscreen() {
    if (!this.scale.fullscreen.available || this.scale.isFullscreen) return;
    this.scale.startFullscreen();
    // Only some browsers can lock orientation, and only once full screen.
    window.screen.orientation?.lock?.('landscape')?.catch(() => {});
  }
}
