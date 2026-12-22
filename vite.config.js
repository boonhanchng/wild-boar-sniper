import { readdirSync } from 'node:fs';
import { defineConfig } from 'vite';

// Images the user has dropped into public/assets. Anything not listed here is
// drawn as a placeholder at boot, so missing files are never requested.
const assetFiles = readdirSync(new URL('./public/assets', import.meta.url)).filter((f) =>
  f.endsWith('.png'),
);

export default defineConfig({
  base: '/wild-boar-sniper/',
  define: { __ASSET_FILES__: JSON.stringify(assetFiles) },
  build: { chunkSizeWarningLimit: 2000 },
  test: { include: ['tests/**/*.test.js'] },
});
