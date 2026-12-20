import { mount, seek, type Player } from '../../story/layer'
import { stops } from '../../story/timeline'
import { loadArt } from './assets'
import { makeDisplay } from './display'
import { makeSound } from './sound'
import { FACE, MAP_START, storyAt } from './story'

export { prefetch } from './assets'

const MAX_PIXELS = 3_100_000

export async function start(): Promise<Player> {
  const { root } = mount('games', `
    <canvas role="img" aria-label="小骑士眼中的星系、游戏地图与鸣潮"></canvas>
    <button id="sound" type="button" aria-label="开启音效" aria-pressed="false">♫</button>
    <button id="map-cue" type="button" hidden>
      <span class="scroll">滚动查看地图</span>
      <span class="swipe">上滑查看地图</span>
      <svg viewBox="0 0 180 22" aria-hidden="true">
        <path id="quill" d="M84 7C60 13 47 0 19 7C39 4 49 13 63 11Q56 16 50 13Q63 21 84 7M17 7L11 4L1 8L11 10Z"/>
        <use href="#quill" transform="translate(180 0) scale(-1 1)"/>
        <path class="needle" d="M90 1Q91 6 96 7L90 16L84 7Q89 6 90 1M90 5L88 8L90 12L92 8Z" fill-rule="evenodd"/>
      </svg>
    </button>
    <span role="status"></span>
  `, `
    canvas { width: 100vw; height: 100dvh; display: block; touch-action: pan-y pinch-zoom; }
    #sound {
      position: absolute;
      top: 24px;
      right: 24px;
      width: 42px;
      height: 42px;
      border: 0;
      background: none;
      color: white;
      text-shadow: 0 1px 5px black;
      font: 22px Georgia, serif;
      cursor: pointer;
    }
    button[aria-pressed="false"] { text-decoration: line-through; }
    #map-cue {
      position: absolute;
      left: 50%;
      bottom: max(4.5dvh, env(safe-area-inset-bottom));
      transform: translateX(-50%);
      padding: 12px 36px 6px;
      border: 0;
      color: #fffced;
      background: radial-gradient(ellipse closest-side, #05091ebb 10%, transparent);
      font: 500 clamp(15px, 1.25vw, 20px)/1.5 "Songti SC", "Noto Serif CJK SC", serif;
      letter-spacing: .22em;
      white-space: nowrap;
      text-shadow: 0 1px 4px #030419, 0 0 12px #080e38;
      cursor: pointer;
    }
    #map-cue:not([hidden]) { display: grid; justify-items: center; gap: 4px; }
    #map-cue span { padding-left: .22em; }
    #map-cue svg { width: 11.5em; fill: currentColor; filter: drop-shadow(0 0 4px #b4daff); }
    #map-cue:is(:hover, :focus-visible) { color: #b5e7ff; }
    .swipe { display: none; }
    @media (pointer: coarse) {
      .scroll { display: none; }
      .swipe { display: inline; }
    }
    @media (prefers-reduced-motion: no-preference) {
      #map-cue { animation: reveal .44s ease-out; }
      .needle { animation: drift 1.8s ease-in-out infinite; }
    }
    @keyframes reveal { from { opacity: 0; translate: 0 6px; } }
    @keyframes drift { 50% { transform: translateY(5px); } }
  `)
  const canvas = root.querySelector('canvas')!
  const button = root.querySelector<HTMLButtonElement>('#sound')!
  const cue = root.querySelector<HTMLButtonElement>('#map-cue')!
  cue.onclick = () => seek(stops.games)
  const display = await makeDisplay(canvas, await loadArt())
  const sound = makeSound(button, root.querySelector<HTMLElement>('[role=status]')!)
  let previous = -1
  function resize() {
    const density = Math.min(2, devicePixelRatio, Math.sqrt(MAX_PIXELS / (innerWidth * innerHeight)))
    display.resize(Math.floor(innerWidth * density), Math.floor(innerHeight * density))
  }
  await display.prepare?.()
  return {
    draw({ game, time, reduced, resized }) {
      if (resized) {
        resize()
      }
      if (!resized && previous === game && (reduced || game >= MAP_START)) {
        return
      }
      const story = storyAt(game)
      cue.hidden = game < FACE - .1 || game > FACE + .12
      button.hidden = game < 1 || story.zoom > 0
      if (game !== previous) {
        sound.update(story)
      }
      display.render(story, innerWidth / innerHeight, time, reduced)
      previous = game
    },
    sound: sound.setEnabled,
    dispose() {
      sound.dispose()
      display.dispose?.()
    },
  }
}
