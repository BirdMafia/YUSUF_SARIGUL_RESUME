import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the site from /YUSUF_SARIGUL_RESUME/.
// Netlify (which sets NETLIFY=true during builds) serves it from the domain root.
export default defineConfig({
  base: process.env.NETLIFY ? '/' : '/YUSUF_SARIGUL_RESUME/',
  plugins: [react()],
});
