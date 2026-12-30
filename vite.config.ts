import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  appType: 'mpa',
  server: {
    port: 4000,
    strictPort: false,
  },
  build: {
    rollupOptions: {
      input: {
        main:        resolve(__dirname, 'index.html'),
        tee:         resolve(__dirname, 'public/tee/index.html'),
        cargo:       resolve(__dirname, 'public/cargo/index.html'),
        hoodie:      resolve(__dirname, 'public/hoodie/index.html'),
        crewneck:    resolve(__dirname, 'public/crewneck/index.html'),
        jacket:      resolve(__dirname, 'public/jacket/index.html'),
        'man-purse': resolve(__dirname, 'public/man-purse/index.html'),
      },
    },
  },
})
