import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  // The site lives in a sub-folder on GitHub Pages.
  base: command === 'build' ? '/Student-and-Alumni-Tracking-System/' : '/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
}));
