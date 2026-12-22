import { describe, expect, it } from 'vitest';
import { classifyHit } from '../src/logic/hit.js';

// A boar's (x, y) is the middle of its feet; w/h is its sprite box.
const boar = (over = {}) => ({ x: 1000, y: 600, w: 200, h: 150, dir: 1, state: 'walk', ...over });

describe('classifyHit', () => {
  it('is a head hit on the front of a boar facing right', () => {
    expect(classifyHit(boar(), { x: 1072, y: 525 })).toBe('head');
  });

  it('is a body hit on the middle of the boar', () => {
    expect(classifyHit(boar(), { x: 990, y: 525 })).toBe('body');
  });

  it('mirrors the head when the boar faces left', () => {
    const left = boar({ dir: -1 });
    expect(classifyHit(left, { x: 1072, y: 525 })).not.toBe('head');
    expect(classifyHit(left, { x: 928, y: 525 })).toBe('head');
  });

  it('is a miss outside both shapes', () => {
    expect(classifyHit(boar(), { x: 1000, y: 430 })).toBeNull();
    expect(classifyHit(boar(), { x: 1200, y: 525 })).toBeNull();
  });

  it('scales with the boar size', () => {
    const small = boar({ w: 80, h: 60 });
    expect(classifyHit(small, { x: 1072, y: 525 })).toBeNull();
    expect(classifyHit(small, { x: 1029, y: 570 })).toBe('head');
  });

  it('never hits a dead boar', () => {
    expect(classifyHit(boar({ state: 'dead' }), { x: 990, y: 525 })).toBeNull();
  });
});

describe('classifyHit on a grazing boar', () => {
  // Head down at the ground: 0.3 of the width ahead, 0.3 of the height up.
  const lowHead = { x: 1060, y: 555 };

  it('has its head lowered', () => {
    expect(classifyHit(boar({ type: 'boar', state: 'graze' }), lowHead)).toBe('head');
  });

  it('does not put a walking boar\'s head down there', () => {
    expect(classifyHit(boar({ type: 'boar', state: 'walk' }), lowHead)).toBeNull();
  });

  it('leaves the boar king upright, since it only stands still', () => {
    const king = boar({ type: 'king', state: 'graze' });
    expect(classifyHit(king, lowHead)).toBeNull();
    expect(classifyHit(king, { x: 1054, y: 516 })).toBe('head');
  });
});
