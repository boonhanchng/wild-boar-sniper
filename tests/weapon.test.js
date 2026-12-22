import { describe, expect, it } from 'vitest';
import { MAG_SIZE, createWeapon, fire, startReload, tickWeapon } from '../src/logic/weapon.js';

describe('weapon', () => {
  it('starts with a full 5-round magazine', () => {
    expect(MAG_SIZE).toBe(5);
    expect(createWeapon().rounds).toBe(5);
  });

  it('uses a round when fired', () => {
    const w = createWeapon();
    expect(fire(w)).toBe('fired');
    expect(w.rounds).toBe(4);
  });

  it('cannot fire again until the bolt delay has passed', () => {
    const w = createWeapon();
    fire(w);
    expect(fire(w)).toBe('blocked');
    expect(w.rounds).toBe(4);
    tickWeapon(w, 1);
    expect(fire(w)).toBe('fired');
  });

  it('starts a reload instead of firing when empty', () => {
    const w = createWeapon();
    w.rounds = 0;
    expect(fire(w)).toBe('reloading');
    expect(w.reloading).toBe(true);
  });

  it('cannot fire while reloading and is full when the reload ends', () => {
    const w = createWeapon();
    fire(w);
    tickWeapon(w, 1);
    expect(startReload(w)).toBe(true);
    expect(fire(w)).toBe('blocked');
    tickWeapon(w, 1);
    expect(w.reloading).toBe(true);
    tickWeapon(w, 1);
    expect(w.reloading).toBe(false);
    expect(w.rounds).toBe(5);
  });

  it('does not reload a full magazine', () => {
    expect(startReload(createWeapon())).toBe(false);
  });
});

describe('reloadProgress', () => {
  it('is 0 when not reloading', async () => {
    const { reloadProgress } = await import('../src/logic/weapon.js');
    expect(reloadProgress(createWeapon())).toBe(0);
  });

  it('runs from 0 to 1 over the reload', async () => {
    const { RELOAD_TIME, reloadProgress } = await import('../src/logic/weapon.js');
    const w = createWeapon();
    w.rounds = 2;
    startReload(w);
    expect(reloadProgress(w)).toBe(0);
    tickWeapon(w, RELOAD_TIME / 2);
    expect(reloadProgress(w)).toBeCloseTo(0.5);
    tickWeapon(w, RELOAD_TIME / 2 + 0.01);
    expect(reloadProgress(w)).toBe(0);
    expect(w.rounds).toBe(5);
  });
});
