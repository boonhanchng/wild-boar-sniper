export const MAG_SIZE = 5;
export const FIRE_DELAY = 0.8;
export const RELOAD_TIME = 1.8;

export function createWeapon() {
  return { rounds: MAG_SIZE, cooldown: 0, reloading: false, reloadLeft: 0 };
}

export function startReload(weapon) {
  if (weapon.reloading || weapon.rounds === MAG_SIZE) return false;
  weapon.reloading = true;
  weapon.reloadLeft = RELOAD_TIME;
  return true;
}

/** @returns {'fired' | 'blocked' | 'reloading'} 'reloading' means an empty magazine started a reload. */
export function fire(weapon) {
  if (weapon.reloading || weapon.cooldown > 0) return 'blocked';
  if (weapon.rounds === 0) {
    startReload(weapon);
    return 'reloading';
  }
  weapon.rounds -= 1;
  weapon.cooldown = FIRE_DELAY;
  return 'fired';
}

/** @returns {boolean} true on the tick a reload finishes. */
export function tickWeapon(weapon, dt) {
  weapon.cooldown = Math.max(0, weapon.cooldown - dt);
  if (!weapon.reloading) return false;
  weapon.reloadLeft -= dt;
  if (weapon.reloadLeft > 0) return false;
  weapon.reloading = false;
  weapon.reloadLeft = 0;
  weapon.rounds = MAG_SIZE;
  return true;
}

/** How far through a reload the rifle is, from 0 to 1; 0 when not reloading. */
export function reloadProgress(weapon) {
  return weapon.reloading ? 1 - weapon.reloadLeft / RELOAD_TIME : 0;
}
