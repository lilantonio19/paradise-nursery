import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// A relative base lets the build work under any GitHub Pages repository name.
export default defineConfig({
  base: './',
  plugins: [react()],
});
