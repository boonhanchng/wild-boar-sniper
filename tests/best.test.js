import { describe, expect, it } from 'vitest';
import { loadBest, saveBest } from '../src/logic/best.js';

const fakeStorage = (initial = {}) => {
  const data = { ...initial };
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
  };
};

describe('best score', () => {
  it('is 0 when nothing is stored', () => {
    expect(loadBest(fakeStorage())).toBe(0);
  });

  it('replaces a lower stored score', () => {
    const st = fakeStorage();
    saveBest(st, 500);
    expect(saveBest(st, 800)).toBe(800);
    expect(loadBest(st)).toBe(800);
  });

  it('keeps a higher stored score', () => {
    const st = fakeStorage();
    saveBest(st, 500);
    expect(saveBest(st, 300)).toBe(500);
    expect(loadBest(st)).toBe(500);
  });

  it('survives broken or unavailable storage', () => {
    expect(loadBest(fakeStorage({ 'wild-boar-sniper.best': 'abc' }))).toBe(0);
    const broken = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('denied'); } };
    expect(loadBest(broken)).toBe(0);
    expect(saveBest(broken, 100)).toBe(100);
  });
});
