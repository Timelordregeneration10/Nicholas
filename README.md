# Nicholas

## 发布到 GitHub Pages

先在 `main` 分支提交源码并推送到 `origin/main`。推送成功后，在仓库根目录执行以下命令。

```sh
npm run deploy
```

发布只使用命令启动时从 `origin/main` 获取的最新提交。脚本在临时 Git 工作区安装依赖并构建站点，本地未推送的提交、暂存和未暂存的修改、未跟踪的文件以及本地 `dist/` 都不会参与发布。

脚本只将临时工作区的 `dist/` 内容提交并推送到 `origin/gh-page`，同时快进本地 `gh-page`。它不会切换当前分支、修改暂存区或推送 `main`。构建失败、发布路径冲突或产物没有变化时不会推送。GitHub Pages 的发布来源保持为 `gh-page` 分支的 `/ (root)`，站点保留 `CNAME` 和 `.nojekyll`。

建议使用 Node.js 22，需要 npm、Git 和 `origin` 的推送权限。要预览本地改动，先执行 `npm run build`，再执行 `npm run preview`，用浏览器打开 <http://127.0.0.1:4173/>。预览需要 Python 3。

## 项目与网址

| 项目 | 发布内容 | 网址 |
| --- | --- | --- |
| 首页 `kilalabest` | `kilalabest/dist/` 的内容 | [根路径 /](https://timelord.cn/) |
| 其他构建项目，如 `xxx` | `xxx/dist/` 的内容 | `/xxx/` |
| 静态项目，如 `Nicholas` | 已纳入 Git 的网页和资源文件 | [原路径 /Nicholas/](https://timelord.cn/Nicholas/) |

新增构建项目时，在仓库一级目录（如 `xxx/`）放置带有 `scripts.build` 的 `package.json`。该脚本应生成 `dist/index.html` 和静态资源。根命令会自动发现项目，无需登记。本地运行 `npm run build` 会清空根目录和各构建项目的 `dist/`，请只在这些目录存放生成文件。

- 缺少 `node_modules/` 时，有 `package-lock.json` 的项目自动执行 `npm ci`，其他有依赖的项目执行 `npm install --no-package-lock`。依赖变动后请先在对应项目更新依赖。
- 子项目使用 `vite build` 或以 `&& vite build` 结尾的脚本时，自动传入 `--base /xxx/`。其他构建方式请把资源路径设为 `./` 或 `/xxx/`。
- 不需要构建的静态项目应在一级目录直接放置 HTML 文件，且不含 `package.json`。新增页面和资源要随源码一起提交并推送到 `main`。支持的文件类型见 [构建脚本](scripts/build.mjs)。

## setting - pages - custom domain => DNS add CNAME

主机记录 

记录类型 

记录值 



@

CNAME

timelordregeneration10.github.io.

www

CNAME

timelordregeneration10.github.io.

timelord

CNAME

timelordregeneration10.github.io.
