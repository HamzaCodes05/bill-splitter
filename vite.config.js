import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 }, // <-- CHANGE DEV PORT HERE
  preview: { port: 3000 }, // <-- CHANGE PREVIEW PORT HERE
});
