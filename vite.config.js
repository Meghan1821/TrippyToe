import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import os from 'os'

// Find the LAN IP of the host machine
const networkInterfaces = os.networkInterfaces()
let lanIp = 'localhost'
for (const key of Object.keys(networkInterfaces)) {
  for (const net of networkInterfaces[key]) {
    if (net.family === 'IPv4' && !net.internal) {
      lanIp = net.address
      break
    }
  }
}

export default defineConfig({
  plugins: [react()],
  define: {
    __LAN_IP__: JSON.stringify(lanIp)
  },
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
    host: true
  }
})
