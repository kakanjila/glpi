import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/apiv2': {
        target: 'http://localhost',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/apiv2/, '/glpi_copie/public/api.php/v2.3'),
      },
      '/apitoken': {
        target: 'http://localhost',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/apitoken/, '/glpi_copie/public/api.php/token'),
      },
      '/apirest': {
        target: 'http://localhost',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/apirest/, '/glpi_copie/public/apirest.php'),
      },
    },
  },
})
