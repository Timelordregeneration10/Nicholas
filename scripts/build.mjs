import { execFileSync } from 'node:child_process'
import {
  copyFileSync, cpSync, existsSync, lstatSync, mkdirSync, readdirSync,
  readFileSync, rmSync, writeFileSync,
} from 'node:fs'
import { basename, dirname, extname, join } from 'node:path'

const home = 'kilalabest'
const output = 'dist'
const staticExtensions = new Set([
  '.htm', '.html', '.css', '.js', '.mjs', '.json', '.wasm',
  '.ico', '.cur', '.jpg', '.jpeg', '.png', '.gif', '.svg', '.webp', '.avif',
  '.mp3', '.mp4', '.webm', '.wav', '.ogg', '.ttf', '.woff', '.woff2', '.otf',
  '.obj', '.mtl', '.glb', '.gltf',
])

function isFile(path) {
  return lstatSync(path, { throwIfNoEntry: false })?.isFile()
}

function buildProject(name) {
  const manifest = JSON.parse(readFileSync(join(name, 'package.json'), 'utf8'))
  const build = manifest.scripts?.build
  if (!build) {
    if (name === home) {
      throw new Error(`${home} 缺少 build 脚本`)
    }
    return
  }

  const destination = name === home ? output : join(output, name)
  if (existsSync(destination)) {
    throw new Error(`发布路径冲突：${destination}`)
  }

  const npm = args => execFileSync('npm', args, { cwd: name, stdio: 'inherit' })
  if (!existsSync(join(name, 'node_modules')) && (manifest.dependencies || manifest.devDependencies)) {
    npm(existsSync(join(name, 'package-lock.json')) ? ['ci'] : ['install', '--no-package-lock'])
  }

  const source = join(name, output)
  rmSync(source, { recursive: true, force: true })
  const args = ['run', 'build']
  if (name !== home && /(?:^|&&\s*)vite build$/.test(build.trim())) {
    args.push('--', '--base', `/${name}/`)
  }
  npm(args)
  if (!isFile(join(source, 'index.html'))) {
    throw new Error(`${name} 构建后缺少 dist/index.html`)
  }
  cpSync(source, destination, {
    recursive: true,
    filter(path) {
      const file = basename(path)
      if (lstatSync(path).isSymbolicLink()) {
        throw new Error(`不能发布符号链接：${path}`)
      }
      return !file.startsWith('.') && file !== 'node_modules' && !file.endsWith('.map')
    },
  })
}

function copyStaticSites() {
  const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0')
  const sites = new Set()
  for (const path of tracked) {
    const [name, file, nested] = path.split('/')
    if (nested || !/\.html?$/i.test(file) || existsSync(join(name, 'package.json'))) {
      continue
    }
    if (existsSync(join(output, name))) {
      throw new Error(`发布路径冲突：${name}`)
    }
    sites.add(name)
  }

  for (const path of tracked) {
    const parts = path.split('/')
    if (!sites.has(parts[0]) || !staticExtensions.has(extname(path).toLowerCase())) {
      continue
    }
    if (parts.some(part => part.startsWith('.') || part === 'node_modules' || part === output)) {
      continue
    }
    if (isFile(path)) {
      const destination = join(output, path)
      mkdirSync(dirname(destination), { recursive: true })
      copyFileSync(path, destination)
    }
  }
  console.log(`已保留 ${sites.size} 个静态项目`)
}

rmSync(output, { recursive: true, force: true })
buildProject(home)
for (const entry of readdirSync('.', { withFileTypes: true })) {
  const name = entry.name
  if (!entry.isDirectory() || name.startsWith('.') || [home, output, 'node_modules'].includes(name)) {
    continue
  }
  if (existsSync(join(name, 'package.json'))) {
    buildProject(name)
  }
}
copyStaticSites()
copyFileSync('CNAME', join(output, 'CNAME'))
writeFileSync(join(output, '.nojekyll'), '')
console.log('站点已生成到 dist/')
