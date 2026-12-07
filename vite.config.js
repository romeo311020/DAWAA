import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// VITE_BASE يُضبط في GitHub Actions (مثل /DAWAA/). محليًا وعلى Firebase Hosting يبقى '/'.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          firebase: ['firebase/app', 'firebase/auth', 'firebase/firestore', 'firebase/storage', 'firebase/functions'],
        },
      },
    },
  },
});
