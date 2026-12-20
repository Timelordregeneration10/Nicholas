import { retryMedia } from '../../story/cdn'
import { mount, seek, type Player } from '../../story/layer'
import { task } from '../../story/prewarm'
import { descent, stops } from '../../story/timeline'
import { crossThreshold } from './arrival'
import { transition } from '../../kilala-intro/src/motion'
import { loadAssets } from './assets'
import tall from '../../public/stills/tall-0.jpg?scene'
import wide from '../../public/stills/wide-0.jpg?scene'
import { stage } from './scene/stage'
import { shot } from './shot'
import { Soundtrack } from './music'
import { Playhead } from './timeline'

async function prepare(canvas: HTMLCanvasElement, assets?: ReturnType<typeof loadAssets>) {
  const scene = assets
    ? stage(canvas, await assets.flight)
    : await (await import('./paper')).paper(canvas)
  try {
    await scene.warmup()
  } catch (error) {
    scene.dispose()
    throw error instanceof Error ? error : new Error(String(error))
  }
  return scene
}

export function start(): Player {
  const { root, host } = mount('fall', `
    <canvas aria-label="绮罗罗穿过云海，坠入花庭"></canvas>
    <img alt="" />
    <button id="enter" type="button"><span>Fall into Bloom ↓</span></button>
    <button id="sound" aria-label="开启声音" aria-pressed="false">♫</button>
  `, `
    canvas { display: block; width: 100vw; height: 100dvh; object-fit: cover; }
    img { position: absolute; object-fit: cover; background: #071449; }
    button {
      position: absolute;
      top: 22px;
      padding: 10px;
      border: none;
      background: none;
      color: white;
      cursor: pointer;
      text-shadow: 0 2px 6px #130933;
    }
    #enter {
      inset: 0 auto auto 0;
      font: 500 11px Plex, monospace;
      text-transform: uppercase;
      letter-spacing: .03em;
    }
    #enter span { position: absolute; left: 28px; top: 32px; }
    #enter:focus-visible { outline: 2px solid white; outline-offset: -6px; border-radius: 16px; }
    #sound { right: 18px; font: 22px Georgia, serif; }
    #sound[aria-pressed="false"] { text-decoration: line-through; }
  `)
  const canvas = root.querySelector('canvas')!
  const preview = root.querySelector('img')!
  retryMedia(preview)
  let card = document.getElementById('trailer')!.getBoundingClientRect()
  // During opening preloading the live card will be ready before it can
  // be seen. Reserve the still for visitors who can already scroll.
  const previewFrame = requestAnimationFrame(() => {
    preview.fetchPriority = 'high'
    preview.src = card.width > card.height ? wide : tall
  })
  let disposed = false
  let scene: Awaited<ReturnType<typeof prepare>> | undefined
  const assets = canvas.getContext('webgl2', { alpha: true, powerPreference: 'high-performance' })
    ? loadAssets() : undefined
  const pending = prepare(canvas, assets).then(result => {
    if (disposed) {
      result.dispose()
    } else {
      scene = result
    }
    return result
  })
  const prepared = task(pending)
  const enter = root.querySelector<HTMLButtonElement>('#enter')!
  const button = root.querySelector<HTMLButtonElement>('#sound')!
  const soundtrack = new Soundtrack()
  const playhead = new Playhead()
  enter.onclick = () => seek(stops.bloom)
  const directory = document.querySelector<HTMLDialogElement>('#directory')!
  function visibility() {
    if (document.hidden || directory.open) {
      soundtrack.fade()
    }
  }
  document.addEventListener('visibilitychange', visibility)
  directory.addEventListener('toggle', visibility)
  return {
    async preload(report) {
      // Let the landing paintings and flask arrive during the flight rig's
      // download and first shadow pass. Navigation reuses both promises.
      cancelAnimationFrame(previewFrame)
      const [result] = await Promise.all([
        pending,
        assets?.preload(value => report(value * .55)),
      ])
      report(.8)
      if ('preload' in result) {
        await result.preload()
      }
      report(1)
    },
    ready(x) {
      // The card remains clickable on a cold scroll. Only playback needs
      // the live rig, and the landing has a separate deadline.
      if (!prepared() || !scene) {
        return x < stops.bloom
      }
      return scene.ready(descent(x))
    },
    draw({ x: position, expand, fall, follow, pointer, dt, time, reduced, resized, dx }) {
      if (resized) {
        card = document.getElementById('trailer')!.getBoundingClientRect()
        scene?.resize()
      }
      const { posterAngle } = transition(position)
      host.style.transformOrigin = [card.left + card.width / 2, card.top + card.height / 2]
        .map(value => value + 'px').join(' ')
      host.style.transform = posterAngle ? 'perspective(1200px) rotateY(' + posterAngle * 2 + 'rad)' : ''
      const margin = 1 - expand
      const width = innerWidth - (innerWidth - card.width) * margin
      const height = innerHeight - (innerHeight - card.height) * margin
      host.style.clipPath = `inset(${card.top * margin}px ${(innerWidth - card.right) * margin}px ${(innerHeight - card.bottom) * margin}px ${card.left * margin}px round ${16 * margin}px)`
      const scale = Math.max(width / innerWidth, height / innerHeight)
      const x = (card.left + card.width / 2 - innerWidth / 2) * margin
      const y = (card.top + card.height / 2 - innerHeight / 2) * margin
      canvas.style.transform = `translate(${x}px, ${y}px) scale(${scale})`
      enter.style.transform = `translate(${card.left * margin}px, ${card.top * margin}px)`
      enter.style.width = width + 'px'
      enter.style.height = height + 'px'
      enter.style.opacity = String(margin)
      enter.hidden = !margin
      button.hidden = expand < 1
      if (!scene) {
        preview.style.inset = `${card.top * margin}px auto auto ${card.left * margin}px`
        preview.style.width = width + 'px'
        preview.style.height = height + 'px'
        return
      }
      preview.hidden = true
      playhead.seek(fall)
      if (dx) {
        playhead.play(dx)
      }
      soundtrack.update(playhead)
      // The route is reversible. Wind, breathing and the flutter of the
      // butterfly keep their own forward clock even on a stationary frame.
      const pose = shot(fall, innerWidth / innerHeight, reduced ? fall : time, pointer.x, pointer.y)
      // Frame the outstretched hand and face inside the narrow preview.
      const crop = 1 - width / (innerWidth * scale)
      pose.worldX -= crop * pose.aspect * .16 * pose.distance / pose.focal
      pose.focal *= 1 - .31 * crop
      crossThreshold(pose, follow, time, reduced)
      scene.render(pose, reduced ? 0 : dt)
    },
    sound(on) {
      button.setAttribute('aria-pressed', String(on))
      button.ariaLabel = on ? '关闭声音' : '开启声音'
      soundtrack.setEnabled(on).catch(error => {
        button.setAttribute('aria-pressed', 'false')
        button.ariaLabel = '浏览器无法播放声音'
        console.warn('无法播放坠落配乐', error)
      })
    },
    dispose() {
      cancelAnimationFrame(previewFrame)
      document.removeEventListener('visibilitychange', visibility)
      directory.removeEventListener('toggle', visibility)
      soundtrack.dispose()
      disposed = true
      scene?.dispose()
    },
  }
}
