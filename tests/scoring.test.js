import { describe, expect, it } from 'vitest';
import { applyHit } from '../src/logic/scoring.js';

const boar = (over = {}) => ({ type: 'boar', lane: 'near', hp: 1, state: 'walk', ...over });
const king = (over = {}) => boar({ type: 'king', hp: 2, ...over });

describe('applyHit', () => {
  it('kills a normal boar with a body hit for 100 in the near lane', () => {
    const b = boar();
    expect(applyHit(b, 'body')).toEqual({ killed: true, points: 100 });
    expect(b.state).toBe('dead');
  });

  it('awards 400 for a head kill in the far lane', () => {
    expect(applyHit(boar({ lane: 'far' }), 'head')).toEqual({ killed: true, points: 400 });
  });

  it('awards 150 for a body kill in the mid lane', () => {
    expect(applyHit(boar({ lane: 'mid' }), 'body')).toEqual({ killed: true, points: 150 });
  });

  it('lets the boar king survive the first body hit and die on the second', () => {
    const k = king();
    const first = applyHit(k, 'body');
    expect(first.killed).toBe(false);
    expect(k.state).not.toBe('dead');
    const second = applyHit(k, 'body');
    expect(second).toEqual({ killed: true, points: 300 });
    expect(k.state).toBe('dead');
  });

  it('kills the boar king with one head hit for triple points', () => {
    expect(applyHit(king(), 'head')).toEqual({ killed: true, points: 600 });
  });
});
