import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: resolve(rootDir, 'web'),
  base: '/',
  publicDir: false,
  plugins: [react()],
  resolve: {
    alias: {
      '@catalog': resolve(rootDir, 'catalog'),
    },
  },
  server: {
    fs: {
      allow: [rootDir],
    },
  },
  build: {
    outDir: resolve(rootDir, 'dist'),
    emptyOutDir: false,
    assetsDir: 'assets/app',
    assetsInlineLimit: 0,
    sourcemap: false,
    rollupOptions: {
      input: {
        portfolio: resolve(rootDir, 'web/index.html'),
        catalog: resolve(rootDir, 'web/katalog/index.html'),
        notfound: resolve(rootDir, 'web/404.html'),
      },
    },
  },
});
