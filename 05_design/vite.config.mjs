import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Ensure ESM compatibility by renaming this file to vite.config.mjs if needed

export default defineConfig({
  plugins: [react()],
  root: './src',
  build: {
    outDir: '../dist',
  },
});
