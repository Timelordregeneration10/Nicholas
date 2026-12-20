import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import { cdnBase } from '../story/cdn.ts'

const directory = fileURLToPath(new URL('../dist/assets/', import.meta.url))
const media = /\.(?:bin|glb|jpe?g|mp3|png|webp|woff2?)$/i
const files = readdirSync(directory).filter(file => file.startsWith('kilalabest-') && media.test(file))
const cdnOrigin = new URL(cdnBase).origin
const roses = cdnBase + 'kilalabest-roses-*.webp'
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const origin = 'http://127.0.0.1:' + server.httpServer.address().port
const errors = []
const front = 38.9498
let browser

function asset(name, extension) {
  const matches = files.filter(file => file.startsWith('kilalabest-' + name + '-') && file.endsWith('.' + extension))
  assert.equal(matches.length, 1, 'Expected one production asset for ' + name + '.' + extension)
  return cdnBase + matches[0]
}

// Keep the production URLs and cross-origin checks. Only the still sequence
// and favicon normally come from Pages. A fallback must be explicitly tested.
async function serveMedia(page) {
  await page.route(url => url.origin === cdnOrigin || (
    url.origin === origin && media.test(url.pathname) && !/^\/stills\/(wide|tall)-[\w-]+\.jpg$/.test(url.pathname)
  ), route => {
    const url = route.request().url()
    const file = url.slice(cdnBase.length)
    if (!url.startsWith(cdnBase) || !files.includes(file)) {
      errors.push('Unexpected media request ' + url)
      return route.abort()
    }
    return route.fulfill({
      path: join(directory, file),
      headers: { 'Access-Control-Allow-Origin': '*', 'Timing-Allow-Origin': '*' },
    })
  })
}

async function observe(page) {
  page.setDefaultTimeout(15000)
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', res => {
    if (res.status() >= 400) {
      errors.push(res.status() + ' ' + res.url())
    }
  })
  page.on('console', message => {
    if (message.type() === 'error' || /GL_INVALID_/.test(message.text())) {
      errors.push(message.text())
    }
  })
  await serveMedia(page)
}

// Hold specific downloads instead of relying on machine-dependent timings.
async function hold(page, pattern) {
  let release
  const pending = new Promise(resolve => { release = resolve })
  await page.route(pattern, async route => {
    await pending
    await route.fallback()
  })
  return release
}

async function preloadedVisit() {
  const page = await browser.newPage({ reducedMotion: 'no-preference' })
  await observe(page)
  const relic = cdnBase + 'kilalabest-relic-*.webp'
  const releaseFlowers = await hold(page, roses)
  const releaseFloor = await hold(page, relic)
  async function checkLoading(label) {
    await page.waitForFunction(text => document.getElementById('file').textContent.includes(text), label)
    assert.ok(await page.locator('body > #loader').isVisible())
    assert.ok(Number(await page.locator('body > #loader #percent').textContent()) < 100)
    assert.equal(await page.locator('html.loading').count(), 1)
  }
  try {
    const flowers = page.waitForRequest(roses)
    await page.goto(origin, { waitUntil: 'domcontentloaded' })
    await flowers
    await page.keyboard.press('Escape')
    await checkLoading('FALL INTO BLOOM')
    const floor = page.waitForRequest(relic)
    releaseFlowers()
    await floor
    await checkLoading('UNDERWATER WORKS')
    const pages = page.waitForRequest(cdnBase + 'kilalabest-content-*.webp')
    releaseFloor()
    await page.waitForSelector('html:not(.loading)')
    await pages
    assert.equal(await page.locator('body > #loader #percent').textContent(), '100')
    assert.equal(await page.locator('#book #stage').count(), 0)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    // An immediate seek must render on the next tick with no fetch barrier.
    for (const x of [1.1, 2.8, 8.14, 10.8, 13.35, 21.3, 25.55, 27, 32.8, 35.45]) {
      const arrived = await page.evaluate(async target => {
        scrollTo(0, innerHeight * target)
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
        return Number(document.body.dataset.position)
      }, x)
      assert.ok(Math.abs(arrived - x) < .002, 'Stopped at ' + arrived + ' on the way to ' + x)
    }
    assert.deepEqual(errors, [])
    console.log('Opening waits for the landing and lake bed before allowing rapid navigation')
  } finally {
    releaseFlowers()
    releaseFloor()
    await page.close()
  }
}

async function failDownload(page, pattern, failLocal) {
  page.on('pageerror', error => errors.push(error.message))
  await serveMedia(page)
  const attempts = []
  await page.route(pattern, route => {
    attempts.push(route.request().url())
    return route.abort()
  }, { times: 1 })
  const local = origin + '/assets/'
  await page.route(local + pattern.slice(cdnBase.length), route => {
    attempts.push(route.request().url())
    return failLocal ? route.abort() : route.continue()
  }, { times: 1 })
  return () => {
    assert.equal(attempts.length, 2)
    assert.ok(attempts[0].startsWith(cdnBase))
    assert.equal(attempts[1], local + attempts[0].slice(cdnBase.length))
  }
}

async function fallbackVisit() {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  try {
    const check = await failDownload(page, asset('kilala-upper', 'bin'), false)
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'connection', { value: { saveData: true } })
    })
    await page.goto(origin, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('html:not(.loading)')
    await page.waitForFunction(() => document.body.dataset.position === '0.0000')
    check()
    assert.deepEqual(errors, [])
    console.log('The portrait loads from Pages when its CDN model is unavailable')
  } finally {
    await page.close()
  }
}

async function interruptedVisit() {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  try {
    const check = await failDownload(page, roses, true)
    await page.goto(origin, { waitUntil: 'domcontentloaded' })
    const retry = page.locator('body > #loader .failure button')
    await retry.waitFor()
    check()
    assert.equal(await page.locator('html.loading').count(), 1)
    assert.equal(await page.locator('body').getAttribute('data-position'), null)
    await retry.click()
    await page.waitForSelector('html:not(.loading)')
    await page.waitForFunction(() => document.body.dataset.position === '0.0000')
    assert.deepEqual(errors, [])
    console.log('Interrupted opening shows a retry and recovers on reload')
  } finally {
    await page.close()
  }
}

// In data-saving mode earlier shots must remain interactive on a cold visit.
async function coldVisit() {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  await observe(page)
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'connection', { value: { saveData: true } })
  })
  const releaseRig = await hold(page, asset('kilala-rest', 'bin'))
  const releaseFlowers = await hold(page, roses)
  const at = x => page.waitForFunction(value =>
    Number(document.body.dataset.position) === value && document.getElementById('waiting').hidden, x)
  try {
    await page.goto(origin, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('html:not(.loading)')
    await page.keyboard.press('ArrowDown')
    await at(1.1)
    await page.locator('#fall img').waitFor()
    await page.locator('#fall #enter').click()
    await page.locator('#waiting').waitFor()
    releaseRig()
    await at(2.8)
    await page.locator('#fall img').waitFor({ state: 'hidden' })
    await page.evaluate(() => scrollTo(0, innerHeight * 5))
    await at(5)
    releaseFlowers()
    await page.evaluate(() => scrollTo(0, innerHeight * 9))
    await at(9)
    const textures = await page.evaluate(() => performance.getEntriesByType('resource')
      .map(entry => entry.name).filter(url => /\/kilalabest-(dawn|roses)-[\w-]+\.webp$/.test(url)))
    assert.equal(textures.length, 2)
    assert.ok(textures.every(url => url.includes('-lite-')))
    assert.deepEqual(errors, [])
    console.log('Profile and freefall remain usable while later assets are pending')
  } finally {
    releaseRig()
    releaseFlowers()
    await page.close()
  }
}

async function visit(width, height, mobile) {
  const page = await browser.newPage({
    viewport: { width, height }, reducedMotion: 'reduce', isMobile: mobile, hasTouch: mobile,
  })
  await observe(page)
  const at = x => page.waitForFunction(value => {
    const current = Number(document.body.dataset.position)
    return Math.abs(current - value) < .002 && document.getElementById('waiting').hidden
  }, x)
  async function seek(x) {
    await page.evaluate(value => scrollTo(0, innerHeight * value), x)
    await at(x)
  }
  async function menu(key, position) {
    await page.locator('.journey-menu').click()
    await page.locator('#directory [data-go="' + key + '"]').click()
    await at(position)
  }
  try {
    await page.goto(origin)
    await page.waitForSelector('html:not(.loading)')
    await at(0)
    assert.match(await page.title(), /雷绮罗姆/)
    await page.keyboard.press('ArrowDown')
    await at(1.1)
    const card = await page.locator('#trailer').boundingBox()
    assert.ok(card)
    // The whole card opens the scene, including away from its corner label.
    const x = card.x + card.width / 2
    const y = card.y + card.height / 2
    if (mobile) {
      await page.touchscreen.tap(x, y)
    } else {
      await page.mouse.click(x, y)
    }
    await at(2.8)
    for (const x of [6, 7.35, 8.14, 9, 9.83, 10.4, 10.8]) {
      await seek(x)
    }
    const title = page.locator('#garden #opening')
    const greeting = page.locator('#garden #greeting')
    await title.waitFor()
    assert.equal(await greeting.isVisible(), false)
    await seek(12.22)
    assert.equal(await title.isVisible(), false)
    assert.equal(await greeting.isVisible(), false)
    await seek(13.35)
    await greeting.waitFor()
    assert.equal(await greeting.locator('h2').textContent(), '花之女神')
    for (const x of [15.2, 19, 21.3, 24]) {
      await seek(x)
    }
    assert.equal(await page.locator('#garden #greeting h2').textContent(), '雷姆')
    const gem = page.locator('#keystone #stone')
    await seek(25.55)
    await gem.waitFor()
    await seek(26.2)
    await gem.waitFor()
    await seek(27)
    await page.locator('#works .card').first().click()
    await page.locator('#works #detail:not([inert])').waitFor()
    await gem.waitFor({ state: 'hidden' })
    assert.match(page.url(), /#\/work\/whalefall$/)
    await page.keyboard.press('Escape')
    await page.locator('#works #detail[inert]').waitFor()
    await page.locator('#works #next').click()
    await page.waitForFunction(() => document.querySelector('#works').shadowRoot.querySelector('#current').textContent === '02')
    await seek(31.02)
    await page.keyboard.press('ArrowDown')
    await page.waitForFunction(() => Math.abs(Number(document.body.dataset.position) - 31.72) < .01)
    await page.keyboard.press('ArrowDown')
    await at(32.8)
    const brush = page.locator('#works #brush')
    assert.equal(await brush.locator('strong').innerText(), '拂去泥沙')
    await brush.click()
    await page.locator('#works #release').waitFor()
    await seek(33.49)
    const socket = await gem.boundingBox()
    assert.ok(socket)
    assert.ok(Math.abs(socket.x + socket.width / 2 - width / 2) < 1)
    assert.ok(Math.abs(socket.y + socket.height / 2 - height / 2) < 2)
    await seek(34.5)
    await gem.waitFor({ state: 'hidden' })
    await menu('stars', 35.45)
    await page.locator('#stars #random').click()
    await page.locator('#stars #detail').waitFor()
    assert.match(page.url(), /#anime\/\d+$/)
    await page.locator('#stars #close-detail').click()
    await page.locator('#stars #grid-mode').click()
    await page.locator('#stars #grid button').first().waitFor()
    await page.locator('#stars #map-mode').click()
    if (mobile) {
      await page.locator('#stars #search-mobile').click()
    }
    await page.locator('#stars #search').fill('Re:Zero')
    await page.locator('#stars #results button').first().click()
    await page.locator('#stars #detail').waitFor()
    await page.keyboard.press('Escape')
    if (mobile) {
      const session = await page.context().newCDPSession(page)
      const touch = (type, y) => session.send('Input.dispatchTouchEvent', {
        type, touchPoints: y ? [{ x: width / 2, y }] : [],
      })
      await touch('touchStart', 580)
      for (let i = 1; i <= 8; i++) {
        await touch('touchMove', 580 - i * 24)
      }
      await page.waitForFunction(() => scrollY > 35.6 * innerHeight)
      // Wait for native momentum to end before seeking to the next shot.
      await page.evaluate(() => {
        document.addEventListener('scrollend', () => {
          document.body.dataset.settled = 'yes'
        }, { once: true })
      })
      await touch('touchEnd')
      await page.waitForFunction(() => document.body.dataset.settled === 'yes')
      await session.detach()
    } else {
      await page.mouse.move(width / 2, height / 2)
      await page.mouse.wheel(0, 280)
    }
    await page.waitForFunction(() => Number(document.body.dataset.position) > 35.6)
    for (const x of [36.8, 37.6, 39.6, 41, 42, 43, 44, 45.3, 47, 48.98, 49, 51.8, 53.1, 54.4, 55.7, 58, 60]) {
      await seek(x)
    }
    await seek(53.1)
    await page.locator('#book .enlarge').first().click()
    const image = page.locator('#book #original img')
    await image.waitFor()
    assert.equal(await image.getAttribute('src'), asset('maze-1', 'jpg'))
    await page.keyboard.press('ArrowRight')
    assert.equal(await image.getAttribute('src'), asset('maze-2', 'jpg'))
    await page.keyboard.press('Escape')
    await image.waitFor({ state: 'hidden' })
    await seek(60)
    const contact = page.locator('#book #contact')
    await contact.click({ trial: true })
    assert.equal(await contact.getAttribute('href'), 'mailto:3497049745@qq.com')
    const assets = await page.evaluate(() => performance.getEntriesByType('resource').map(r => r.name))
    assert.ok(assets.includes(asset('anchor', 'bin')))
    for (const name of ['kilala-upper', 'kilala-rest', 'kirara-prop']) {
      const url = asset(name, 'bin')
      assert.equal(assets.filter(entry => entry === url).length, 1, name)
    }
    assert.equal(assets.some(name => /\/(?:kilalabest-)?(spine|bone-color|bone-mro)-/.test(name)), false)
    for (let i = 1; i <= 6; i++) {
      assert.ok(assets.includes(asset('maze-' + i, 'jpg')))
    }
    for (const x of [45.3, 35.45, 32.8, 26.2, 24, 12, 6, 1.1, 0]) {
      await seek(x)
    }
    await page.locator('#character').waitFor({ state: 'hidden' })
    assert.ok(await page.locator('.layer').evaluateAll(nodes =>
      nodes.every(node => node.inert && getComputedStyle(node).opacity === '0')))
    if (mobile) {
      await page.locator('#frame .burger').click()
      await page.locator('#directory [data-go="contact"]').click()
    } else {
      await page.locator('#frame [data-go="contact"]').click()
    }
    await at(60)
    await contact.click({ trial: true })
    await menu('rem', 24.1)
    await page.keyboard.press('Home')
    await at(0)
    if (mobile) {
      await touchPlayback(page, seek, at)
    }
    assert.deepEqual(errors, [])
    console.log(width + '×' + height, 'navigation, interactions, reversal and mail target passed')
  } finally {
    await page.close()
  }
}

async function touchPlayback(page, seek, at) {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const session = await page.context().newCDPSession(page)
  async function swipe(dx, dy) {
    const x = dx > 0 ? 345 : 44
    const y = dy > 0 ? 715 : 120
    const touch = (type, touchPoints) => session.send('Input.dispatchTouchEvent', { type, touchPoints })
    await touch('touchStart', [{ x, y }])
    const steps = 7
    for (let i = 1; i <= steps; i++) {
      await touch('touchMove', [{ x: x - dx * i / steps, y: y - dy * i / steps }])
    }
    await touch('touchEnd', [])
  }
  try {
    await seek(2.46)
    await swipe(0, 534)
    await page.waitForFunction(() => Number(document.body.dataset.position) > 3)
    await swipe(0, -140)
    await at(2.8)
    // Touch devices can also deliver a wheel with no native scroll
    // while a fling is suppressed. That input must still reverse the shot.
    await swipe(0, 145)
    await page.waitForFunction(() => Number(document.body.dataset.position) > 3)
    await page.evaluate(() => window.dispatchEvent(new WheelEvent('wheel', { deltaY: -95, cancelable: false })))
    await at(2.8)
    await seek(35.45)
    await swipe(220, 16)
    await page.waitForTimeout(310)
    assert.equal(await page.evaluate(() => Number(document.body.dataset.position)), 35.45)
    await swipe(0, 205)
    await at(front)
    const cue = page.locator('#games #map-cue')
    assert.equal(await cue.innerText(), '上滑查看地图')
    await swipe(0, -180)
    await at(35.45)
    await seek(44.96)
    await swipe(275, 0)
    await page.waitForFunction(() => Number(document.body.dataset.position) > 45.6)
    await swipe(-170, 0)
    await at(45.3)
    await page.setViewportSize({ width: 844, height: 390 })
    await page.waitForFunction(() => Math.abs(scrollY / innerHeight - 45.3) < .002)
    await page.keyboard.press('Home')
    await at(0)
  } finally {
    await session.detach()
  }
}

async function autoplayVisit() {
  const page = await browser.newPage({ viewport: { width: 1024, height: 768 }, reducedMotion: 'no-preference' })
  await observe(page)
  const at = x => page.waitForFunction(value => Number(document.body.dataset.position) === value, x, { timeout: 35000 })
  const past = x => page.waitForFunction(value => Number(document.body.dataset.position) > value, x)
  async function stop(x) {
    await at(x)
    // Allow enough time for a following input to count as a new gesture.
    await page.waitForTimeout(220)
    assert.equal(await page.evaluate(() => Number(document.body.dataset.position)), x)
    assert.ok(await page.evaluate(value => Math.abs(scrollY - value * innerHeight) <= 1, x))
  }

  try {
    // Exercise WebKit's truncation of fractional scrollTo offsets on the
    // Chrome runner. A subpixel echo must not reverse the sequence.
    await page.addInitScript(() => {
      const scroll = window.scrollTo.bind(window)
      window.scrollTo = (left, top) => {
        if (typeof left === 'number') {
          scroll(left, Math.trunc(top))
        } else {
          scroll(left)
        }
      }
    })
    await page.goto(origin)
    await page.locator('#skip').click()
    await at(0)
    await page.evaluate(() => scrollTo(0, innerHeight * 2.625))
    await at(2.625)
    await page.mouse.move(0, 0)
    for (const delta of [2, 9, 26, 55, 88, 112, 98, 57, 40, 16, 13, 9, 5, 4, 2]) {
      await page.mouse.wheel(0, delta)
    }
    await past(3.1)
    await page.mouse.wheel(0, -90)
    await stop(2.8)
    await page.keyboard.press('ArrowDown')
    await past(3.1)
    await page.locator('.journey-menu').click()
    const paused = await page.evaluate(() => document.body.dataset.position)
    await page.waitForTimeout(240)
    assert.equal(await page.evaluate(() => document.body.dataset.position), paused)
    await page.keyboard.press('Escape')
    await stop(9)
    const landing = await page.screenshot()
    await page.waitForTimeout(360)
    assert.equal(await page.evaluate(() => Number(document.body.dataset.position)), 9)
    assert.ok(!landing.equals(await page.screenshot()), 'the stationary landing should stay alive')

    await page.evaluate(() => scrollTo(0, innerHeight * 32.8))
    await stop(32.8)
    await page.mouse.move(512, 365)
    await page.mouse.wheel(0, 550)
    await stop(35.45)
    // Rotating or zooming and reading the library are local interactions.
    await page.keyboard.down('Shift')
    await page.mouse.wheel(0, -90)
    await page.keyboard.up('Shift')
    await page.locator('#stars #grid-mode').click()
    await page.mouse.move(512, 365)
    await page.mouse.wheel(0, 320)
    await page.waitForFunction(() => document.querySelector('#stars').shadowRoot.querySelector('#library').scrollTop > 0)
    await stop(35.45)
    await page.locator('#stars #map-mode').click()
    await page.mouse.move(512, 365)
    await page.mouse.wheel(0, -54)
    await stop(33.49)
    await page.locator('#keystone #stone').waitFor()
    await page.mouse.wheel(0, -570)
    await page.locator('#works #brush').waitFor()
    await page.locator('#works #socket').click()
    await stop(35.45)
    await page.mouse.wheel(0, 50)
    await stop(front)
    const cue = page.locator('#games #map-cue')
    assert.equal(await cue.innerText(), '滚动查看地图')
    await page.mouse.wheel(0, -40)
    await stop(35.45)
    await page.keyboard.press('ArrowDown')
    await stop(front)
    await cue.click()
    await stop(41)

    await page.evaluate(() => scrollTo(0, innerHeight * 45.125))
    await at(45.125)
    await page.mouse.wheel(220, 0)
    await past(45.7)
    await page.mouse.wheel(-100, 0)
    await stop(45.3)
    await page.mouse.wheel(0, 70)
    await past(46)
    await page.mouse.wheel(0, -100)
    await page.waitForFunction(() => Number(document.body.dataset.position) < 45.96)
    await page.mouse.wheel(0, 100)
    await stop(51.75)
    assert.equal(await page.locator('#book .enlarge:visible').count(), 1)
    await page.keyboard.press('ArrowUp')
    await page.waitForFunction(() => Number(document.body.dataset.position) < 51.5)
    await page.evaluate(() => scrollTo(0, innerHeight * 55.75))
    await stop(55.75)
    await page.mouse.wheel(0, 125)
    await stop(60)
    await page.locator('#book #contact').click({ trial: true })
    await page.keyboard.press('ArrowUp')
    await page.locator('#book #contact[inert]').waitFor()
    await stop(55.875)
    await page.locator('#book #contact').waitFor({ state: 'hidden' })
    await page.locator('.journey-menu').click()
    await page.locator('#directory [data-go="drawings"]').click()
    await stop(51.75)
    await page.mouse.wheel(0, -80)
    await page.waitForFunction(() => Number(document.body.dataset.position) < 51.4)
    assert.deepEqual(errors, [])
    console.log('Five automatic shots, reversal, interactive stops, menu pause and manual override passed')
  } finally {
    await page.close()
  }
}

async function linkedVisit() {
  const page = await browser.newPage({ viewport: { width: 1024, height: 768 } })
  await observe(page)
  try {
    const work = page.locator('#works #detail:not([inert]) #title')
    await page.goto(origin + '/#/work/bloom')
    await work.waitFor()
    assert.equal(await work.textContent(), 'Bloom')
    await page.goto(origin + '/#/work/drift')
    await page.waitForFunction(() => Number(document.body.dataset.position) > 29.38)
    assert.equal(await work.textContent(), 'Drift')
    await page.goto(origin + '/#anime/21355')
    await page.locator('#stars #detail').waitFor()
    assert.match(await page.title(), /从零开始/)
    await page.setViewportSize({ width: 390, height: 844 })
    await page.waitForFunction(() => Math.abs(scrollY / innerHeight - 35.45) < .002)
    await page.keyboard.press('Escape')
    await page.keyboard.press('m')
    await page.locator('#stars #sound[aria-pressed="true"]').waitFor()
    await page.locator('.journey-menu').click()
    assert.equal(await page.locator('#directory [aria-current]').getAttribute('data-go'), 'stars')
    await page.locator('#directory [data-go="games"]').click()
    await page.locator('#games #sound[aria-pressed="true"]').waitFor()
    await page.locator('#games #sound').click()
    await page.evaluate(() => scrollTo(0, 32.4 * innerHeight))
    const brush = page.locator('#works #brush')
    await brush.waitFor()
    const socket = page.locator('#works #socket')
    const target = await socket.boundingBox()
    const crystal = await page.locator('#keystone #stone').boundingBox()
    assert.ok(target && crystal)
    assert.ok(Math.abs(target.x + target.width / 2 - crystal.x - crystal.width / 2) < target.width / 2)
    assert.ok(Math.abs(target.y + target.height / 2 - crystal.y - crystal.height / 2) < target.height / 2)
    await socket.click()
    await page.waitForFunction(() => {
      const position = Number(document.body.dataset.position)
      return position >= 33.49 && position <= 33.92
    })
    await page.locator('#keystone #stone').waitFor()
    await page.waitForFunction(() => Number(document.body.dataset.position) > 35.44)
    await page.locator('#stars #random').waitFor()
    await page.keyboard.press('Home')
    await page.waitForFunction(() => document.body.dataset.position === '0.0000')
    assert.equal(await page.locator('#frame [data-audio]').getAttribute('aria-pressed'), 'false')
    assert.deepEqual(errors, [])
    console.log('Normal motion, work and anime links, resize, menu, shared sound and gem activation passed')
  } finally {
    await page.close()
  }
}

try {
  const options = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }
  browser = await chromium.launch(options)
  await preloadedVisit()
  await fallbackVisit()
  await interruptedVisit()
  await coldVisit()
  await visit(1280, 800, false)
  await visit(390, 844, true)
  await linkedVisit()
  await autoplayVisit()
  const flat = await browser.newPage({ reducedMotion: 'reduce' })
  await observe(flat)
  await flat.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (name, ...args) {
      return name === 'webgl2' ? null : get.call(this, name, ...args)
    }
  })
  await flat.goto(origin)
  await flat.waitForSelector('html:not(.loading)')
  for (const x of [1, 5, 8.14, 9, 9.83, 10.8, 12, 13.35, 24, 25.7, 26.2, 27, 31.72, 33.86, 34, 35.5, 39, 42, 47, 51.75, 60]) {
    await flat.evaluate(value => scrollTo(0, innerHeight * value), x)
    await flat.waitForFunction(value => Math.abs(Number(document.body.dataset.position) - value) < .002, x)
    if (x === 51.75) {
      await flat.locator('#book .enlarge:visible').click()
      await flat.locator('#book #original img[src="' + asset('content', 'jpg') + '"]').waitFor()
      await flat.keyboard.press('Escape')
    }
  }
  const contact = flat.locator('#book #contact')
  await contact.click({ trial: true })
  for (const [width, height, layout] of [[390, 844, 'tall'], [844, 390, 'wide']]) {
    await flat.setViewportSize({ width, height })
    await flat.locator('#book img[src$="' + layout + '-11.jpg"]').waitFor()
    await contact.click({ trial: true })
    const hit = await contact.boundingBox()
    assert.ok(hit && hit.x >= 0 && hit.x + hit.width <= width && hit.y + hit.height <= height)
  }
  await flat.close()
  assert.deepEqual(errors, [])
  console.log('WebGL disabled, all chapters and mail target passed')
} finally {
  await browser?.close()
  await server.close()
}
