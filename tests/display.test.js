import { describe, expect, it } from 'vitest';
import { needsInstallHint } from '../src/logic/display.js';

describe('needsInstallHint', () => {
  it('is shown in a browser tab that cannot go full screen', () => {
    expect(needsInstallHint({ standalone: false, fullscreenAvailable: false })).toBe(true);
  });

  it('is hidden when the page can go full screen itself', () => {
    expect(needsInstallHint({ standalone: false, fullscreenAvailable: true })).toBe(false);
  });

  it('is hidden when launched from the home screen', () => {
    expect(needsInstallHint({ standalone: true, fullscreenAvailable: false })).toBe(false);
  });
});
