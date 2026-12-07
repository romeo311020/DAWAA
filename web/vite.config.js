import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const page = (file) => fileURLToPath(new URL(file, import.meta.url));

// VITE_BASE يُضبط في GitHub Actions (مثل /DAWAA/). محليًا وعلى Firebase Hosting يبقى '/'.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  build: {
    sourcemap: false,
    rollupOptions: {
      // صفحتان: التطبيق الرئيسي + بوابة الإدارة admin.html
      input: { main: page('./index.html'), admin: page('./admin.html') },
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          firebase: ['firebase/app', 'firebase/auth', 'firebase/firestore', 'firebase/storage', 'firebase/functions'],
        },
      },
    },
  },
});
