const KEY = 'wild-boar-sniper.best';

// Storage can be missing or blocked (private browsing); the game still runs.
export function loadBest(storage) {
  try {
    const n = Number(storage.getItem(KEY));
    return Number.isFinite(n) && n > 0 ? n : 0;
  } catch {
    return 0;
  }
}

/** Stores the score if it beats the stored one; returns the best of the two. */
export function saveBest(storage, score) {
  const best = Math.max(loadBest(storage), score);
  try {
    storage.setItem(KEY, String(best));
  } catch {
    // nothing to do: the score just is not remembered
  }
  return best;
}
