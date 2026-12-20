import { readFile } from 'node:fs/promises'
import { basename, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import type { Plugin } from 'vite'

// Long edges in pixels. Portraits and line drawings need more detail than
// distant scenery, particles and tiled surface maps.
const sizes: Record<string, number> = {
  dawn: 640, eye: 640, vapor: 448, sylph: 384,
  eden: 960, marble: 512, arcade: 768, roses: 768, wisteria: 768,
  aether: 960, jasmine: 704, iris: 704, flora: 1152, aura: 1152, asteria: 1152,
  guardian: 1152, butterfly: 252, flask: 512, skyline: 960, blooms: 576, plume: 672,
  'glass-normal': 160, 'grain-normal': 320, matcap: 192, tuff: 320, relic: 640, sand: 512,
  content: 1280, cover: 768, nebula: 1024, 'wide-0': 640, 'tall-0': 640,
}

async function thumbnail(path: string, edge: number) {
  const image = sharp(path).resize(edge, edge, { fit: 'inside', withoutEnlargement: true })
  return image.webp({ quality: 76, alphaQuality: 88, lossless: path.endsWith('glass-normal.png') }).toBuffer()
}

// The cloud is ordered by height. Keep samples across its entire extent.
export function thinCloud(data: Uint8Array) {
  const stride = 10
  const step = 6
  if (data.length % stride) {
    throw new Error('花朵点云数据不完整')
  }
  const result = new Uint8Array(Math.ceil(data.length / (stride * step)) * stride)
  for (let offset = 0; offset < data.length; offset += stride * step) {
    result.set(data.subarray(offset, offset + stride), offset / step)
  }
  return result
}

export function sceneAssets(): Plugin {
  const network = fileURLToPath(new URL('../story/network.ts', import.meta.url))
  let production = false
  let base = './'
  return {
    name: 'scene-assets',
    enforce: 'pre',
    configResolved(config) {
      production = config.command === 'build'
      base = config.base
    },
    async resolveId(source, importer) {
      if (source.includes('/public/') && /\.jpg\?(scene|original)$/.test(source)) {
        const asset = await this.resolve(source, importer, { skipSelf: true })
        if (asset) {
          return '\0' + asset.id
        }
      }
    },
    async load(id) {
      const originalOnly = id.endsWith('.jpg?original')
      if (!originalOnly && !id.endsWith('?scene')) {
        return
      }
      const file = id.replace(/^\0/, '').split('?')[0]
      const asset = file.match(/\/public\/((?:maze|stills)\/[^/]+|content\.jpg)$/)
      const filename = asset ? asset[1].replace('/', '-') : basename(file)
      let original = 'import full from ' + JSON.stringify(file + '?url')
      if (asset) {
        // A public scan can be both an illustrated page and a zoomable
        // original. Rollup deduplicates the two imports by file content.
        if (production) {
          this.addWatchFile(file)
          const ref = this.emitFile({ type: 'asset', name: filename, source: await readFile(file) })
          original = 'const full = import.meta.ROLLUP_FILE_URL_' + ref
        } else {
          original = 'const full = ' + JSON.stringify(base + asset[1])
        }
      }
      if (!production || originalOnly) {
        return original + '\nexport default full'
      }
      this.addWatchFile(file)
      const name = basename(file, extname(file))
      const points = file.endsWith('/flora.bin')
      const source = points ? thinCloud(await readFile(file)) : await thumbnail(file, sizes[name] ?? 832)
      const ref = this.emitFile({
        type: 'asset',
        name: basename(filename, extname(file)) + '-lite' + (points ? '.bin' : '.webp'),
        source,
      })
      return `${original}
        import { compactAssets } from ${JSON.stringify(network)}
        export default compactAssets() ? import.meta.ROLLUP_FILE_URL_${ref} : full`
    },
  }
}
