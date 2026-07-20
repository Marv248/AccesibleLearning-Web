import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: '/web/',
  plugins: [vue()],
  server: {
    proxy: {
      '/backend': {
        // LOCAL
        target: 'http://localhost:5173',
        // AZURE
        // target: 'http://marco-des.mexicocentral.cloudapp.azure.com',
        target: 'http://marco-des.mexicocentral.cloudapp.azure.com',
        changeOrigin: true,
        secure: false
       }
    }
  }
})
