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
