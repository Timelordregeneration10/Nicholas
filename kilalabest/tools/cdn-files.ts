import { createHash } from 'node:crypto'
import { copyFile, mkdir, readFile, readdir } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { cdnBase, cdnPrefix } from '../story/cdn'
import { isUpload } from './cdn-assets'

const directory = resolve('dist/assets')
const parallel = 4
const timeout = 120_000

// Read the built site, including split chunks and CSS. Do not upload
// source artwork, local fallback frames or unused files from public/.
async function inventory() {
  const assets = await readdir(directory)
  const names = assets.filter(isUpload).sort()
  const sources = assets.filter(name => /\.(js|css)$/.test(name)).map(name => join(directory, name))
  sources.push(resolve('dist/index.html'))
  const references = new Set<string>()
  for (const path of sources) {
    const text = await readFile(path, 'utf8')
    for (const tail of text.split(cdnBase).slice(1)) {
      const file = /^[\w.-]+/.exec(tail)?.[0]
      if (file?.startsWith(cdnPrefix)) {
        references.add(file)
      }
    }
  }
  const missing = names.filter(name => !references.delete(name))
  if (!names.length || missing.length || references.size) {
    throw new Error('站点地址与文件清单不一致\n' + [...missing, ...references].join('\n'))
  }
  return names
}

async function exportFiles(names: string[]) {
  // A different set gets its own directory. Never mix earlier exports
  // into a new PicGo selection or delete anything the user added.
  const id = createHash('sha256').update(names.join('\n')).digest('hex').slice(0, 10)
  const target = resolve('exports', cdnPrefix + 'cdn-' + id)
  await mkdir(target, { recursive: true })
  for (const name of names) {
    await copyFile(join(directory, name), join(target, name))
  }
  console.log('请将以下目录中的 %d 个文件原名上传到图床根目录\n%s', names.length, target)
}

async function checkFile(name: string) {
  const response = await fetch(cdnBase + name, { signal: AbortSignal.timeout(timeout) })
  if (!response.ok) {
    throw new Error('HTTP ' + response.status)
  }
  const origin = response.headers.get('access-control-allow-origin')
  if (origin !== '*' && origin !== 'https://timelord.cn') {
    throw new Error('缺少允许网站访问的跨域响应头')
  }
  const bytes = Buffer.from(await response.arrayBuffer())
  if (!bytes.equals(await readFile(join(directory, name)))) {
    throw new Error('文件内容不一致，请检查重命名、压缩或转码设置')
  }
}

async function checkFiles(names: string[]) {
  const queue = names.values()
  let failed = 0
  async function worker() {
    for (const name of queue) {
      try {
        await checkFile(name)
      } catch (error) {
        failed++
        console.error(name, error instanceof Error ? error.message : String(error))
      }
    }
  }
  await Promise.all(Array.from({ length: parallel }, worker))
  if (failed) {
    throw new Error(failed + ' 个 CDN 文件校验失败')
  }
  console.log('已逐字节核对全部 %d 个 CDN 文件及跨域响应头', names.length)
}

const names = await inventory()
if (process.argv[2] === 'export') {
  await exportFiles(names)
} else if (process.argv[2] === 'check') {
  await checkFiles(names)
} else {
  throw new Error('请使用 npm run cdn:export 或 npm run cdn:check')
}
