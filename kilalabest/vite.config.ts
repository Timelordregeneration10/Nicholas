import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import { cdnAssets } from './tools/cdn-assets'
import { modelAssets } from './tools/model-assets'
import { sceneAssets } from './tools/scene-assets'

const directory = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  base: './',
  plugins: [modelAssets(), sceneAssets(), cdnAssets()],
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
