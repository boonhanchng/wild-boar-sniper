const BONUS_PER_SECOND = 10;

export function createSession(cfg, score = 0) {
  return { status: 'playing', score, kills: 0, target: cfg.target, timeLeft: cfg.time, timeBonus: 0 };
}

export function addPoints(session, points) {
  if (session.status !== 'playing') return;
  session.score += points;
}

export function addKill(session, points) {
  if (session.status !== 'playing') return;
  session.score += points;
  session.kills += 1;
  if (session.kills >= session.target) {
    session.timeBonus = Math.floor(session.timeLeft) * BONUS_PER_SECOND;
    session.score += session.timeBonus;
    session.status = 'won';
  }
}

export function tickSession(session, dt) {
  if (session.status !== 'playing') return;
  session.timeLeft = Math.max(0, session.timeLeft - dt);
  if (session.timeLeft === 0) session.status = 'lost';
}
