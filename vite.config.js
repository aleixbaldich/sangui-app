import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: {
        joc: fileURLToPath(new URL('./index.html', import.meta.url)),
        presentacio: fileURLToPath(new URL('./landing.html', import.meta.url)),
      },
    },
  },
})
