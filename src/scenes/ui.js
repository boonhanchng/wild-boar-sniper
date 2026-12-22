import { FONT } from '../assets.js';

export function label(scene, x, y, text, size, color = '#ffffff') {
  return scene.add
    .text(x, y, text, {
      fontFamily: FONT,
      fontSize: `${size}px`,
      fontStyle: 'bold',
      color,
      stroke: '#000000',
      strokeThickness: Math.max(3, Math.round(size / 8)),
      padding: { top: 6, bottom: 4 },
    })
    .setOrigin(0.5);
}

/** Fills the screen with an image, cropping the overflow. */
export function cover(scene, key) {
  const { width, height } = scene.scale;
  const image = scene.add.image(width / 2, height / 2, key);
  image.setScale(Math.max(width / image.width, height / image.height));
  return image;
}

export function textButton(scene, x, y, text, onTap) {
  const button = label(scene, x, y, text, 40, '#1b1b12')
    .setStroke('#000000', 0)
    .setBackgroundColor('#f1c453')
    .setPadding(36, 16, 36, 14)
    .setInteractive({ useHandCursor: true });
  // On release, not press: browsers only allow full screen from a completed tap.
  button.on('pointerup', onTap);
  return button;
}

/** Rebuilds a simple static scene when the screen size changes. */
export function restartOnResize(scene, data) {
  const restart = () => scene.scene.restart(data);
  scene.scale.on('resize', restart);
  scene.events.once('shutdown', () => scene.scale.off('resize', restart));
}
