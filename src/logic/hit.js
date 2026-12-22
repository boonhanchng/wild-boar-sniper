// Hit shapes are ellipses given as fractions of the boar's sprite box, for a
// boar facing right with (x, y) at the middle of its feet. Tune them here if
// the artwork's head sits somewhere else.
export const HEAD = { cx: 0.36, cy: -0.5, rx: 0.14, ry: 0.2 };
export const BODY = { cx: -0.05, cy: -0.5, rx: 0.38, ry: 0.3 };

function inside(boar, shape, point) {
  const dx = (point.x - (boar.x + boar.dir * shape.cx * boar.w)) / (shape.rx * boar.w);
  const dy = (point.y - (boar.y + shape.cy * boar.h)) / (shape.ry * boar.h);
  return dx * dx + dy * dy <= 1;
}

/** @returns {'head' | 'body' | null} */
export function classifyHit(boar, point) {
  if (boar.state === 'dead') return null;
  if (inside(boar, HEAD, point)) return 'head';
  if (inside(boar, BODY, point)) return 'body';
  return null;
}
