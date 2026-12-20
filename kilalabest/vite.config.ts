import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const directory = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  base: './',
  resolve: {
    alias: {
      '@garden': directory('./gardenGoddess/src'),
      '@lake': directory('./lakeGoddess/src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith('/three/build/three.core.js')) {
            return 'three-core'
          }
          if (id.endsWith('/three/build/three.module.js')) {
            return 'three-renderer'
          }
          if (id.endsWith('/src/data/catalog.json')) {
            return 'anilist'
          }
        },
      },
    },
  },
})
