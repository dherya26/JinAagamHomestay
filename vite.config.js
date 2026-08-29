import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: false,
    proxy: {
      // The Guest Assistant calls `/api/chat` relatively, because in production
      // that is a Vercel serverless function sitting next to the site. In dev
      // there is no such function, so the call is forwarded to the Express
      // server, which mounts the very same handler. The rest of the site uses
      // the absolute VITE_API_URL and is unaffected by this proxy.
      '/api/chat': {
        target: process.env.VITE_DEV_API_ORIGIN || 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
