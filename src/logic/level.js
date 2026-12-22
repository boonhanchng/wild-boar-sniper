export function levelConfig(level) {
  const n = Math.max(1, level);
  return {
    level: n,
    target: Math.min(15, 3 + 2 * n),
    time: 60,
    spawnEvery: Math.max(1, 2.6 - 0.2 * (n - 1)),
    maxAlive: Math.min(9, 4 + n),
    kingChance: n < 2 ? 0 : Math.min(0.35, 0.1 + 0.05 * (n - 2)),
    speedMul: Math.min(2.2, 1 + 0.1 * (n - 1)),
  };
}
