/**
 * Whether to tell the player to add the game to the home screen. That is the
 * only way to lose the browser bars where a page cannot go full screen itself
 * (iPhone Safari), and pointless once the game already runs without them.
 */
export function needsInstallHint({ standalone, fullscreenAvailable }) {
  return !standalone && !fullscreenAvailable;
}
