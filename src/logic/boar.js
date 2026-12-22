export const WORLD_W = 2560;
export const WORLD_H = 720;

export const LANES = {
  // Feet positions, fitted to the ground in the bg_mid artwork.
  far: { y: 495, scale: 0.38 },
  mid: { y: 560, scale: 0.6 },
  near: { y: 635, scale: 0.85 },
};
const LANE_ORDER = ['far', 'mid', 'near'];

const TYPES = {
  boar: { w: 240, h: 180, hp: 1, speed: 55 },
  king: { w: 320, h: 240, hp: 2, speed: 45 },
};

const FLEE_MULT = 3;
const SCARE_RADIUS = 450;
const EDGE_MARGIN = 20;

/** Creates a boar just outside a world edge, walking inward. */
export function spawnBoar(cfg, rng) {
  const fromLeft = rng() < 0.5;
  const lane = LANE_ORDER[Math.min(2, Math.floor(rng() * 3))];
  const type = rng() < cfg.kingChance ? 'king' : 'boar';
  const t = TYPES[type];
  const { y, scale } = LANES[lane];
  const w = t.w * scale;
  return {
    type,
    lane,
    x: fromLeft ? -(w / 2 + EDGE_MARGIN / 2) : WORLD_W + w / 2 + EDGE_MARGIN / 2,
    y,
    w,
    h: t.h * scale,
    dir: fromLeft ? 1 : -1,
    speed: t.speed * Math.sqrt(scale) * (0.8 + 0.4 * rng()) * cfg.speedMul,
    state: 'walk',
    timer: 3 + rng() * 5,
    hp: t.hp,
    gone: false,
  };
}

export function updateBoar(boar, dt, rng) {
  if (boar.state === 'dead') return;

  if (boar.state === 'flee') {
    boar.x += boar.dir * boar.speed * FLEE_MULT * dt;
  } else {
    boar.timer -= dt;
    if (boar.state === 'walk') {
      boar.x += boar.dir * boar.speed * dt;
      if (boar.timer <= 0) {
        boar.state = 'graze';
        boar.timer = 1.5 + rng() * 2.5;
      }
    } else if (boar.timer <= 0) {
      boar.state = 'walk';
      boar.timer = 3 + rng() * 5;
      if (rng() < 0.3) boar.dir = -boar.dir;
    }
  }

  const limit = boar.w / 2 + EDGE_MARGIN;
  if (boar.x < -limit || boar.x > WORLD_W + limit) boar.gone = true;
}

/** A missed shot sends every live boar within earshot running away from it. */
export function scareBoars(boars, point) {
  for (const boar of boars) {
    if (boar.state === 'dead') continue;
    if (Math.hypot(boar.x - point.x, boar.y - point.y) > SCARE_RADIUS) continue;
    boar.state = 'flee';
    boar.dir = boar.x < point.x ? -1 : 1;
  }
}
