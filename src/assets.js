/* global __ASSET_FILES__ */
import { walkFrames } from './logic/frames.js';

// Every image the game can use, with the size its placeholder is drawn at.
export const ASSETS = {
  bg_far: [2560, 720],
  bg_mid: [2560, 720],
  bg_front: [2560, 720],
  boar_walk_1: [512, 384],
  boar_walk_2: [512, 384],
  boar_graze: [512, 384],
  boar_dead: [512, 384],
  king_walk_1: [640, 480],
  king_walk_2: [640, 480],
  king_dead: [640, 480],
  title: [1280, 720],
  btn_fire: [256, 256],
  btn_scope: [256, 256],
  btn_reload: [256, 256],
  icon_bullet: [64, 128],
};

// Filled in at build time from public/assets (see vite.config.js).
const provided = new Set(__ASSET_FILES__.map((file) => file.replace(/\.png$/, '')));

export const hasAsset = (key) => provided.has(key);

// Walk cycles: frames 1-2 are in ASSETS; provide _walk_3 .. _walk_8 for a smoother walk.
export const WALK = {
  boar: walkFrames('boar', hasAsset),
  king: walkFrames('king', hasAsset),
};

export const FONT = 'system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
