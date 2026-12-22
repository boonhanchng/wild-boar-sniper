import { describe, expect, it } from 'vitest';
import { addKill, addPoints, createSession, tickSession } from '../src/logic/session.js';

const cfg = { target: 5, time: 60 };

describe('session', () => {
  it('starts playing with the carried score', () => {
    const s = createSession(cfg, 300);
    expect(s).toMatchObject({ status: 'playing', score: 300, kills: 0, target: 5, timeLeft: 60 });
  });

  it('is won on the last kill, with a bonus of 10 per second left', () => {
    const s = createSession(cfg, 0);
    for (let i = 0; i < 4; i++) addKill(s, 100);
    expect(s.status).toBe('playing');
    tickSession(s, 20.5);
    addKill(s, 100);
    expect(s.status).toBe('won');
    expect(s.kills).toBe(5);
    expect(s.timeBonus).toBe(390);
    expect(s.score).toBe(890);
  });

  it('is lost when time runs out', () => {
    const s = createSession(cfg, 0);
    tickSession(s, 59);
    expect(s.status).toBe('playing');
    tickSession(s, 2);
    expect(s.status).toBe('lost');
    expect(s.timeLeft).toBe(0);
  });

  it('ignores kills and time once finished', () => {
    const s = createSession(cfg, 0);
    tickSession(s, 61);
    addKill(s, 100);
    addPoints(s, 50);
    expect(s.score).toBe(0);
    expect(s.kills).toBe(0);
  });

  it('adds points without a kill', () => {
    const s = createSession(cfg, 0);
    addPoints(s, 50);
    expect(s.score).toBe(50);
    expect(s.kills).toBe(0);
  });
});
