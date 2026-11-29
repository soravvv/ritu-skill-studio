import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `npm run build` → dist/ (static hosting). Vitest reuses this config.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
});
