import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from https://birdmafia.github.io/YUSUF_SARIGUL_RESUME/
export default defineConfig({
  base: '/YUSUF_SARIGUL_RESUME/',
  plugins: [react()],
});
