import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Separate long-lived chunks: React and the destination database change
        // far less often than app code, so browsers keep them cached across deploys.
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'react';
          if (id.includes('node_modules/lucide-react')) return 'icons';
          if (id.includes('/src/data/')) return 'destinations';
        }
      }
    }
  },
  server: {
    port: 5173,
    host: true,
    proxy: { '/api': 'http://127.0.0.1:8000' } // the Python backend, see README
  }
})
