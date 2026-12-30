import { svelte } from '@sveltejs/vite-plugin-svelte';
import Sonda from 'sonda/vite';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    svelte(),
    mode === 'analyze' &&
      Sonda({
        outputDir: 'dist',
        filename: 'bundle-report',
        format: ['html', 'json'],
        open: false,
        gzip: true,
      }),
  ],
  base: './',
  build: {
    // Sonda needs source maps, the published build does not include them
    sourcemap: mode === 'analyze',
  },
}));
