// Hit shapes are ellipses given as fractions of the boar's sprite box, for a
// boar facing right with (x, y) at the middle of its feet. Tune them here if
// the artwork's head sits somewhere else.
// These values are fitted to the artwork in public/assets.
export const HEAD = { cx: 0.27, cy: -0.56, rx: 0.17, ry: 0.2 };
// A grazing boar (not the king, which has no grazing picture) has its head down.
export const HEAD_GRAZE = { cx: 0.3, cy: -0.3, rx: 0.16, ry: 0.2 };
export const BODY = { cx: -0.07, cy: -0.48, rx: 0.34, ry: 0.28 };

function inside(boar, shape, point) {
  const dx = (point.x - (boar.x + boar.dir * shape.cx * boar.w)) / (shape.rx * boar.w);
  const dy = (point.y - (boar.y + shape.cy * boar.h)) / (shape.ry * boar.h);
  return dx * dx + dy * dy <= 1;
}

/** @returns {'head' | 'body' | null} */
export function classifyHit(boar, point) {
  if (boar.state === 'dead') return null;
  const head = boar.state === 'graze' && boar.type === 'boar' ? HEAD_GRAZE : HEAD;
  if (inside(boar, head, point)) return 'head';
  if (inside(boar, BODY, point)) return 'body';
  return null;
}
