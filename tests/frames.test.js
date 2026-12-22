import { describe, expect, it } from 'vitest';
import { frameAt, walkFrames } from '../src/logic/frames.js';

const having = (...keys) => (key) => keys.includes(key);

describe('walkFrames', () => {
  it('always has the two base frames, even with no images provided', () => {
    expect(walkFrames('boar', having())).toEqual(['boar_walk_1', 'boar_walk_2']);
  });

  it('adds extra provided frames in order', () => {
    const has = having('boar_walk_1', 'boar_walk_2', 'boar_walk_3', 'boar_walk_4');
    expect(walkFrames('boar', has)).toEqual(['boar_walk_1', 'boar_walk_2', 'boar_walk_3', 'boar_walk_4']);
  });

  it('stops at the first gap in the numbering', () => {
    const has = having('king_walk_3', 'king_walk_5');
    expect(walkFrames('king', has)).toEqual(['king_walk_1', 'king_walk_2', 'king_walk_3']);
  });

  it('uses at most 8 frames', () => {
    expect(walkFrames('boar', () => true)).toHaveLength(8);
  });
});

describe('frameAt', () => {
  const frames = ['a', 'b', 'c', 'd'];

  it('plays every frame once per cycle', () => {
    expect([0, 0.25, 0.5, 0.75].map((c) => frameAt(frames, c))).toEqual(frames);
  });

  it('loops', () => {
    expect(frameAt(frames, 1.3)).toBe('b');
    expect(frameAt(frames, 7)).toBe('a');
  });
});
