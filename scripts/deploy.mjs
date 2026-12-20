import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { delimiter, join } from 'node:path'

const source = 'refs/remotes/origin/main'
const branch = 'refs/heads/gh-page'

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim()
}

// 从空索引生成整棵站点目录，避免带入源码或上次发布的旧文件。
function siteTree(dist, index) {
  const options = {
    env: { ...process.env, GIT_INDEX_FILE: index },
    encoding: 'utf8',
  }
  execFileSync('git', [`--work-tree=${dist}`, 'add', '--all', '--force', '--', '.'], options)
  return execFileSync('git', ['write-tree'], options).trim()
}

function buildSite(revision) {
  const temp = mkdtempSync(join(tmpdir(), 'nicholas-pages-'))
  const worktree = join(temp, 'main')
  const dist = join(worktree, 'dist')
  try {
    git('worktree', 'add', '--quiet', '--detach', worktree, revision)
    if (!existsSync(join(worktree, 'package.json'))) {
      throw new Error('origin/main 缺少根目录 package.json，请先将构建脚本提交并推送到 main')
    }
    // 去掉外层 npm 注入的本地工具路径，子项目会添加自己的 node_modules/.bin。
    const path = process.env.PATH.split(delimiter)
      .filter(dir => !dir.endsWith(join('node_modules', '.bin')))
      .join(delimiter)
    execFileSync('npm', ['run', 'build'], {
      cwd: worktree,
      stdio: 'inherit',
      env: { ...process.env, PATH: path, NODE_PATH: '' },
    })
    if (!existsSync(join(dist, 'index.html'))) {
      throw new Error('origin/main 构建后缺少站点入口 dist/index.html')
    }
    return siteTree(dist, join(temp, 'index'))
  } finally {
    if (existsSync(join(worktree, '.git'))) {
      git('worktree', 'remove', '--force', worktree)
    }
    rmSync(temp, { recursive: true, force: true })
  }
}

// 只允许快进 gh-page，不覆盖本地独有的提交，也不切换当前分支。
git('fetch', '--no-tags', 'origin', `refs/heads/main:${source}`, `${branch}:${branch}`)
const revision = git('rev-parse', source)
const previous = git('rev-parse', branch)
console.log(`正在构建 origin/main：${revision}`)
const tree = buildSite(revision)
if (tree === git('rev-parse', `${previous}^{tree}`)) {
  console.log('gh-page 内容未变，无需推送')
} else {
  const commit = git('commit-tree', tree, '-p', previous, '-m', `Deploy GitHub Pages from main ${revision}`)
  git('push', '--no-follow-tags', 'origin', `${commit}:${branch}`)
  git('update-ref', branch, commit, previous)
  console.log(`已发布到 origin/gh-page：${commit}`)
}
