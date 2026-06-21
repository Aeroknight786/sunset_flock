import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    port: 5187,
    strictPort: true,
  },
  preview: {
    port: 4173,
  },
});
