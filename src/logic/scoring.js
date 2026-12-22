const BASE = { body: 100, head: 200 };
const LANE_MULT = { near: 1, mid: 1.5, far: 2 };
const KING_MULT = 3;
const WOUND_POINTS = 50;

/** Applies a hit to the boar and returns what it was worth. */
export function applyHit(boar, hit) {
  boar.hp = hit === 'head' ? 0 : boar.hp - 1;
  if (boar.hp > 0) return { killed: false, points: WOUND_POINTS };
  boar.state = 'dead';
  const typeMult = boar.type === 'king' ? KING_MULT : 1;
  return { killed: true, points: BASE[hit] * LANE_MULT[boar.lane] * typeMult };
}
