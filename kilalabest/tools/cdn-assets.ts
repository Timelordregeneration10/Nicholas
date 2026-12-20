import type { Plugin } from 'vite'
import { cdnBase, cdnPrefix } from '../story/cdn'

// Only versioned media leave the site. Entry points, code, styles and
// the favicon can change independently of the files uploaded with PicGo.
const media = /\.(?:bin|webp|png|jpe?g|woff2|mp3)$/i

export function isUpload(name: string) {
  return name.startsWith(cdnPrefix) && media.test(name)
}

export function cdnUrl(path: string) {
  const file = path.slice('assets/'.length)
  if (path.startsWith('assets/') && isUpload(file)) {
    return cdnBase + file
  }
}

export function cdnAssets(): Plugin {
  return {
    name: 'kilala-cdn',
    apply: 'build',
    config() {
      return {
        experimental: { renderBuiltUrl: cdnUrl },
        build: {
          rollupOptions: {
            output: {
              assetFileNames(asset) {
                const prefix = asset.names.some(name => media.test(name)) ? cdnPrefix : ''
                return 'assets/' + prefix + '[name]-[hash][extname]'
              },
            },
          },
        },
      }
    },
    // The model and scene plugins use Rollup file references directly.
    resolveFileUrl({ fileName }) {
      const url = cdnUrl(fileName)
      if (url) {
        return JSON.stringify(url)
      }
    },
    transformIndexHtml() {
      return [{
        tag: 'link',
        attrs: { rel: 'preconnect', href: new URL(cdnBase).origin, crossorigin: true },
        injectTo: 'head-prepend',
      }]
    },
  }
}
