import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// This Vite alias makes `@static/...` resolve to `src/assets/...`,
// preserving the import paths used in the original melian-good codebase.
const staticAlias = {
  '@static': path.resolve(__dirname, 'src/assets'),
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  publicDir: 'public',
  clearScreen: false,
  resolve: {
    alias: staticAlias,
  },
  server: {
    port: 1420,
    strictPort: true,
    watch: {
      ignored: ['**/src-tauri/**'],
    },
  },
  envPrefix: ['VITE_', 'TAURI_ENV_'],
  optimizeDeps: {
    exclude: ['gen1.wasm.js'],
  },
  build: {
    target: 'chrome105',
    outDir: 'dist',
  },
});
