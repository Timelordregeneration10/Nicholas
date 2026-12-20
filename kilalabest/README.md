# 雷绮罗姆 · Nicholas Burkhardt

绮罗罗在坠落途中接到一只星瓶，在花园着陆，回头带你走入星落之庭。穿过蔷薇拱门，跟随蝴蝶与三位女神相遇。雷姆留下的宝石沉入湖中，沿着锚链和六件作品抵达湖底。石盘开启后，番剧星系出现在小骑士眼中。地图最后一站是《鸣潮》，光芒褪去，手绘册翻开。

[浏览全程画面](docs/journey.jpg)

## 本地运行

项目使用 Vite、TypeScript 和 Three.js，在 Node.js 22 下验证。进入本目录后运行以下命令。

```sh
npm ci
npm run dev
```

- 用滚轮或触摸滑动推进、倒放。方向键和空格逐段前进，Shift + 空格后退，Home 和 End 直达两端。点击顶部菜单可跳到任一章。
- 滚到自动播放区间的起点即向前播放，从后面往上滚到终点即倒放。同向滚动可加速，反向滚动可随时改向，松手后沿最后一次输入的方向播到本段边界。
- 每段播完都会停下，方便探索或阅读。打开目录或切换标签页会暂停，跳章会结束当前播放。
- 声音默认关闭。点击声音按钮或按 M 后，声音跟随所在章节切换。
- 水下作品卡可展开，按 Esc 或滚动返回。到湖底后，左右移动鼠标、横向轻扫或点击“拂去泥沙”就能露出石盘。点击宝石或继续下滚可将它嵌入石盘。
- 星系支持搜索、筛选、拖动、双指缩放。鼠标用 Shift + 滚轮缩放，点击星星可查看番剧。在星空上向上滚回宝石，向下滚到骑士正面。滚动或点击“滚动查看地图”展开游戏地图，地图也支持横向滑动。
- 点击画册书页可查看原图，左右键切换，Esc 关闭。点击 Contact Me 可打开本机邮件应用。
- 开启系统的“减少动态效果”时，五段镜头均由手动滚动控制。无法启用 WebGL 2 时，部分场景使用 Canvas 2D 和预渲染分镜。

| 自动播放起点 | 终点 | 正常速度下的时长 |
| --- | --- | --- |
| 坠落卡片铺满屏幕 | 绮罗罗在花庭站稳 | 约 17 秒 |
| 宝石嵌入湖底石盘 | 可自由探索的番剧星系 | 约 3 秒 |
| 离开星系 | 骑士正脸与地图提示 | 约 4 秒 |
| 地图滑到《鸣潮》 | 画册完整展开 | 约 8 秒 |
| 最后一页开始合拢 | Contact Me 完整显现 | 约 6 秒 |

## 构建和验证

```sh
npm run verify
npm run preview
```

`verify` 依次执行单元测试、TypeScript 严格检查、生产构建和浏览器测试。浏览器测试用 Playwright Core 调用本机 Chrome，也可以设置 `CHROME_PATH` 指向兼容的 Chromium 可执行文件。测试用构建目录中的文件模拟 CDN 跨域响应和下载失败。只需构建时可用 `npm run build`。

把整个 `dist/` 目录放到 HTTP 静态服务器即可。站点支持部署到子目录，作品和番剧详情使用哈希链接，例如 `#/work/bloom` 和 `#anime/21355`。

## 上传 CDN 资源

在 `kilalabest/` 目录下操作。开发服务使用本地素材。生产构建将模型、点云、图片、字体和音效指向 `story/cdn.ts` 配置的 jsDelivr 地址。HTML、脚本、样式、站点图标和备用分镜序列由站点提供。

1. 执行 `npm run cdn:export`，打开命令输出的 `exports/kilalabest-cdn-…/`。目录名随文件清单变化，已通过 Git 忽略。
2. 将目录里的文件平铺上传至 [kilala-img-bed](https://github.com/Timelordregeneration10/kilala-img-bed) 的根目录。保留文件名、大小写、扩展名和原始内容，关闭 PicGo 重命名、压缩、水印和格式转换。PicGo 未接收的文件可从 GitHub 网页上传。文件名包含内容哈希，后续只需补传新增文件，保留旧文件供已缓存的页面使用。
3. 上传后执行 `npm run cdn:check`。该命令重新构建并从 CDN 下载所有目标文件，比对字节和跨域响应头。出现异常时按输出的文件名检查上传状态及 CDN 缓存。
4. 按仓库根目录的发布流程提交并推送源码，再从根目录运行 `npm run deploy`。保留完整的 `dist/assets/`，关键资源从 CDN 读取失败时会重试站点副本。

## 加载与资源维护

测速时用 `npm run build` 和 `npm run preview`。开发服务与正式包都拆分绮罗罗模型，其他模型压缩与弱网贴图生成仅在正式构建中启用。

- `tools/model-assets.ts` 对顶点数据做高精度量化、差分与 gzip 压缩。`story/model.ts` 缓存下载的数据，每幕单独创建骨骼。三幕共用 `kilala.glb` 的上半身，片头额外加载 `kirara.glb` 中握持烤肉的手臂与道具。坠落和画册补齐全身。替换模型后请检查材质分组、关节顺序和手臂衔接。
- `story/network.ts` 优先用首屏 CDN 资源的下载量和实际传输时间估算网速，排除缓存命中和两批下载之间的空闲时间。低于约 200 KB/s 或开启节省流量时，`?scene` 导入使用 `tools/scene-assets.ts` 生成的小尺寸贴图和精简点云。样本不足时优先沿用当前标签页的轻量档，再参考浏览器提示。获得新的测速结果后可切回高清档。
- 普通入口由 `story/main.ts` 的 `preloadOpening` 依次准备坠落、花园与湖面、水下作品、宝石和星系。进度按阶段和已完成的资源加权，关键镜头完成预绘后再开始片头。跳过片头或开启减少动态效果时也会等待这些资源。直接打开肖像、作品或番剧链接时按目标加载。浏览器提供 `saveData` 节流信号时仅在进入章节时启动该章。
- 片头开始时优先预取游戏地图，再预取画册。由 `preloadAt` 和 `compactPreload` 控制场景创建时机，按需解码并分帧上传贴图。每个场景用 `ready(x)` 检查当前镜头的资源，画册按跨页顺序准备。原画和外部番剧封面仍按需加载。
- 复测慢网时，新开浏览器上下文，启用 WebGL，设置 800 kbps 下载、100 ms 延迟。保留缓存以便同一次浏览中复用资源。分别观察片头开始、首页可操作、点击坠落及各幕交接时的等待。

替换原画时请同步更新下列 WebP 预览。图册查看器仍使用原图。

| 原图 | 预览 | 尺寸 |
| --- | --- | --- |
| `kilala-intro/src/art/clubroom.webp` | 同目录的 `clubroom-preview.webp` | 836 × 470 |
| `public/content.jpg` | `drawing/src/art/content.webp` | 1916 × 2676 |
| `public/cover.jpg` | `drawing/src/art/cover.webp` | 1100 × 1540 |

片头字体使用 `kilala-intro/src/art/*-latin.woff2`，保留了原字体文件。若新增其他文字系统或斜体样式，可从原字体重新导出所需字形和字轴。

## 编辑入口

| 内容 | 位置 |
| --- | --- |
| 名称、个人介绍、目录 | `index.html` |
| 滚动位置、镜头重叠和章节导航 | `story/timeline.ts`、`story/main.ts` |
| 自动播放区间、时长和手势 | `story/autoplay.ts`、`story/gestures.ts` |
| 坠落、接瓶和回望 | `kilala-fall/src/scene/vessel.ts`、`kilala-fall/src/choreography.ts`、`kilala-fall/src/arrival.ts` |
| 花庭、拱门和湖面 | `gardenGoddess/src/story.ts`、`gardenGoddess/src/arch.ts`、`lakeGoddess/src/shaders/` |
| 宝石轨迹及水下石盘 | `story/key-path.ts`、`story/keystone.ts`、`showreel/src/lake/` |
| 船锚、锁链和水下镜头 | `showreel/src/scene/anchor.ts`、`showreel/src/scene/camera.ts` |
| 六件作品的图文 | `showreel/src/works.ts` |
| 番剧数据、封面和头像地址 | `anime-galaxy/src/data/catalog.json`、`anime-galaxy/src/data/media.ts` |
| 游戏地图顺序和封面 | `game-hollowWurthering/src/games.ts`、`game-hollowWurthering/src/art/` |
| 画册顺序和原画 | `drawing/src/prints.ts`、`public/content.jpg`、`public/maze/1.jpg` 至 `6.jpg` |
| 联系邮箱 | `drawing/src/view.html` |

番剧数据为 NicholasBurkhardt 的 2026-12-19 本地快照，共 1,086 条，含不同观看状态。番剧封面和头像按需从 AniList CDN 加载，离线或图片失效时仍可搜索番剧、查看文字详情。

六张游戏封面从指定图床下载后随站点提供，来源文件名为 `kilalabest-assets-game-<名称>.webp`。对应名称依次为 `hollowknight`、`endinglilies`、`terreria`、`astlibra`、`skull`、`no11`。[图床目录](https://cdn.jsdelivr.net/gh/Timelordregeneration10/kilala-img-bed/)

## 道具建模

星瓶、宝石和船锚模型已随项目提供。日常开发无需运行 Blender。修改造型后，可在项目根目录用以下命令分别生成 `story/art/` 中的两个模型和 `showreel/src/art/anchor.glb`。命令在 macOS 的 Blender 5.3.1 中验证过。

```sh
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python-exit-code 1 -P "$PWD/tools/model_relics.py"
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python-exit-code 1 -P "$PWD/tools/model_anchor.py"
```

玻璃、高光和宝石切面由 `story/shaders/` 中的着色器绘制。第一人称手部与瓶身位于 `lakeGoddess/public/scene/flask.webp`，无 WebGL 的横竖屏分镜位于 `public/stills/`。
