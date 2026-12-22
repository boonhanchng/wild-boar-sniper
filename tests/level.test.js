import { describe, expect, it } from 'vitest';
import { levelConfig } from '../src/logic/level.js';

describe('levelConfig', () => {
  it('starts with 5 kills in 60 seconds and no kings', () => {
    const l1 = levelConfig(1);
    expect(l1.target).toBe(5);
    expect(l1.time).toBe(60);
    expect(l1.kingChance).toBe(0);
  });

  it('gets harder', () => {
    const l1 = levelConfig(1);
    const l3 = levelConfig(3);
    expect(l3.target).toBeGreaterThan(l1.target);
    expect(l3.speedMul).toBeGreaterThan(l1.speedMul);
    expect(l3.spawnEvery).toBeLessThan(l1.spawnEvery);
  });

  it('has boar kings from level 2', () => {
    expect(levelConfig(2).kingChance).toBeGreaterThan(0);
  });

  it('stays playable at very high levels', () => {
    const l50 = levelConfig(50);
    expect(l50.target).toBeLessThanOrEqual(15);
    expect(l50.spawnEvery).toBeGreaterThanOrEqual(1);
    expect(l50.kingChance).toBeLessThanOrEqual(0.35);
    expect(l50.maxAlive).toBeLessThanOrEqual(9);
  });
});
