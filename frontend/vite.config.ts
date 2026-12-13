import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Це важливо для Docker
    port: 5173,
    proxy: {
      '/api': {
        // Проксування API-запитів на серверне ядро
        target: 'http://inventory-api:8080', 
        changeOrigin: true,
        secure: false,
      },
      '/images': {
         // Проксування статичних зображень товарів
         target: 'http://inventory-api:8080',
         changeOrigin: true,
         secure: false,
      },
      '/hubs': {
         target: 'http://inventory-api:8080',
         changeOrigin: true,
         secure: false,
         ws: true,
      }
    }
  }
})