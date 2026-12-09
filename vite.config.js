import { defineConfig } from 'vite';

// Static production build -> dist/. Relative base so it deploys from any
// static host or sub-path (GitHub Pages project pages included).
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900,
  },
});
