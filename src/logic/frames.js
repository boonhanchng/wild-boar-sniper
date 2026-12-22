const BASE_FRAMES = 2;
export const MAX_WALK_FRAMES = 8;

/**
 * Walk-cycle image keys for 'boar' or 'king'. Frames 1 and 2 always exist
 * (drawn as placeholders if not provided); frames 3..8 are used when provided,
 * up to the first gap in the numbering.
 */
export function walkFrames(prefix, has) {
  const frames = [];
  for (let i = 1; i <= MAX_WALK_FRAMES; i++) {
    const key = `${prefix}_walk_${i}`;
    if (i > BASE_FRAMES && !has(key)) break;
    frames.push(key);
  }
  return frames;
}

/** The frame to show at a point in the walk cycle (1 = one full cycle). */
export function frameAt(frames, cycle) {
  const phase = cycle - Math.floor(cycle);
  return frames[Math.min(frames.length - 1, Math.floor(phase * frames.length))];
}
