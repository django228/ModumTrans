import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Для GitHub Pages (проектный сайт): VITE_BASE_PATH=/имя-репо/
const base = process.env.VITE_BASE_PATH?.replace(/\/?$/, '/') || '/';

export default defineConfig({
  base,
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
      },
    },
  },
});
