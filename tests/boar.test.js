import { describe, expect, it } from 'vitest';
import { WORLD_W, scareBoars, spawnBoar, updateBoar } from '../src/logic/boar.js';

const rng = () => 0.5;
const boar = (over = {}) => ({
  type: 'boar', lane: 'near', x: 1000, y: 650, w: 200, h: 150,
  dir: 1, speed: 60, state: 'walk', timer: 5, hp: 1, gone: false, ...over,
});

describe('updateBoar', () => {
  it('walks in its direction at its speed', () => {
    const b = boar();
    updateBoar(b, 0.5, rng);
    expect(b.x).toBe(1030);
    const l = boar({ dir: -1 });
    updateBoar(l, 0.5, rng);
    expect(l.x).toBe(970);
  });

  it('stops to graze when the walk timer runs out, then stays put', () => {
    const b = boar({ timer: 0.1 });
    updateBoar(b, 0.2, rng);
    expect(b.state).toBe('graze');
    const x = b.x;
    updateBoar(b, 0.5, rng);
    expect(b.x).toBe(x);
  });

  it('walks again after grazing', () => {
    const b = boar({ state: 'graze', timer: 0.1 });
    updateBoar(b, 0.2, rng);
    expect(b.state).toBe('walk');
  });

  it('does not move when dead', () => {
    const b = boar({ state: 'dead' });
    updateBoar(b, 1, rng);
    expect(b.x).toBe(1000);
  });

  it('is gone once past the edge of the world', () => {
    const b = boar({ x: WORLD_W + 130 });
    updateBoar(b, 1, rng);
    expect(b.gone).toBe(true);
  });
});

describe('scareBoars', () => {
  it('makes a nearby boar flee away from the shot, faster than walking', () => {
    const near = boar({ x: 1000, dir: 1, state: 'graze' });
    const far = boar({ x: 2200 });
    scareBoars([near, far], { x: 1100, y: 600 });
    expect(near.state).toBe('flee');
    expect(near.dir).toBe(-1);
    expect(far.state).toBe('walk');
    updateBoar(near, 1, rng);
    expect(1000 - near.x).toBeGreaterThan(60);
  });

  it('leaves dead boars alone', () => {
    const dead = boar({ state: 'dead' });
    scareBoars([dead], { x: 1000, y: 600 });
    expect(dead.state).toBe('dead');
  });

  it('keeps fleeing instead of grazing', () => {
    const b = boar({ state: 'flee', timer: 0 });
    updateBoar(b, 1, rng);
    expect(b.state).toBe('flee');
  });
});

describe('spawnBoar', () => {
  const cfg = { kingChance: 0, speedMul: 1 };

  it('enters from a world edge walking inward', () => {
    const fromLeft = spawnBoar(cfg, () => 0.1);
    expect(fromLeft.x).toBeLessThan(0);
    expect(fromLeft.dir).toBe(1);
    const fromRight = spawnBoar(cfg, () => 0.9);
    expect(fromRight.x).toBeGreaterThan(WORLD_W);
    expect(fromRight.dir).toBe(-1);
  });

  it('makes farther boars smaller', () => {
    const lanes = {};
    for (const r of [0.1, 0.5, 0.9]) {
      const seq = [0.1, r, 0.5, 0.5, 0.5];
      let i = 0;
      const b = spawnBoar({ kingChance: 0, speedMul: 1 }, () => seq[i++ % seq.length]);
      lanes[b.lane] = b;
    }
    expect(lanes.far.w).toBeLessThan(lanes.mid.w);
    expect(lanes.mid.w).toBeLessThan(lanes.near.w);
    expect(lanes.far.y).toBeLessThan(lanes.near.y);
  });

  it('spawns a tougher, bigger king when the chance allows', () => {
    const k = spawnBoar({ kingChance: 1, speedMul: 1 }, rng);
    expect(k.type).toBe('king');
    expect(k.hp).toBe(2);
    const b = spawnBoar({ kingChance: 0, speedMul: 1 }, rng);
    expect(b.type).toBe('boar');
    expect(b.hp).toBe(1);
    expect(k.w).toBeGreaterThan(b.w);
  });

  it('is faster with a higher speed multiplier', () => {
    const slow = spawnBoar({ kingChance: 0, speedMul: 1 }, rng);
    const fast = spawnBoar({ kingChance: 0, speedMul: 1.5 }, rng);
    expect(fast.speed).toBeGreaterThan(slow.speed);
  });
});
