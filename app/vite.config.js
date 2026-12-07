import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
const appRoot = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    outDir: "../aplicacion",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(appRoot, "index.html"),
        mapa: resolve(appRoot, "mapa.html"),
      },
    },
  },
})
