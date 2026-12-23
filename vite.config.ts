import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';
import { mkdirSync, readFileSync, writeFileSync } from 'fs';
import type { Plugin } from 'vite';
import { ROUTES, renderHead } from './src/seo/routes';

/** Gera um HTML por rota (com título e canonical próprios) e um 404.html. */
function staticRouteHtml(): Plugin {
  let outDir = 'dist';
  return {
    name: 'static-route-html',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const html = readFileSync(path.join(outDir, 'index.html'), 'utf8');
      for (const route of Object.keys(ROUTES)) {
        const dir = path.join(outDir, route);
        mkdirSync(dir, { recursive: true });
        writeFileSync(path.join(dir, 'index.html'), renderHead(html, route));
      }
      writeFileSync(path.join(outDir, '404.html'), renderHead(html, '/404'));
    },
  };
}

export default defineConfig({
  plugins: [react(), staticRouteHtml()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  define: {
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY || process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY)
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'istanbul',
      reporter: ['text', 'json', 'html'],
    },
  },
});
