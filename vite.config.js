import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'https://localhost:7072', // tu backend
        changeOrigin: true,
        secure: false, // si el certificado es auto-firmado
      },
    },
  },
});
