import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react'; // se usares react plugin

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // Garante que simulas o browser DOM
    setupFiles: ['./vitest.setup.ts'], // Carrega os matchers globais do DOM
  },
});