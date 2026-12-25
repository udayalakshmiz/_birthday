import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Simple Vite configuration for React (JavaScript)
// Optimized for easy local development and Vercel deployment.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    // Split Spline runtime into its own chunk so the initial page loads super fast
    rollupOptions: {
      output: {
        manualChunks: {
          spline: ['@splinetool/react-spline'],
          gsap: ['gsap'],
        },
      },
    },
  },
});
