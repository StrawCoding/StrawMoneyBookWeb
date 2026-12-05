// Real-browser regression checks for the homepage progressive reveal hotfix.
// Usage: node scripts/home-reveal-e2e.mjs
// Env:   REVEAL_E2E_CHROME=/path/to/chrome   (optional; defaults to Playwright's bundled chromium)
//        REVEAL_E2E_OUT=/dir                 (screenshots + JSON evidence; default: scratch dir)
//        REVEAL_E2E_LABEL=before|after       (screenshot file prefix)
// Exit code 0 = all checks passed; 1 = at least one check failed.
import { chromium } from 'playwright'
import { execFileSync, spawn } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import net from 'node:net'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = process.env.REVEAL_E2E_OUT || '/root/.hermes/cache/scratch/home-reveal-e2e'
const LABEL = process.env.REVEAL_E2E_LABEL || 'run'
mkdirSync(OUT, { recursive: true })

const VIEWPORTS = [
  { width: 320, height: 568 },
  { width: 360, height: 640 },
  { width: 390, height: 844 },
  { width: 780, height: 380 },
]
const vpName = (v) => `${v.width}x${v.height}`

const freePort = () =>
  new Promise((resolve, reject) => {
    const s = net.createServer()
    s.unref()
    s.on('error', reject)
    s.listen(0, '127.0.0.1', () => {
      const { port } = s.address()
      s.close(() => resolve(port))
    })
  })

const waitHttp = async (url, timeoutMs = 20000) => {
  const start = Date.now()
  for (;;) {
    try {
      const r = await fetch(url)
      if (r.ok) return
    } catch {
      /* not up yet */
    }
    if (Date.now() - start > timeoutMs) throw new Error(`preview not reachable: ${url}`)
    await new Promise((r) => setTimeout(r, 250))
  }
}

// ---------- browser helpers ----------
const launchBrowser = () =>
  chromium.launch({
    headless: true,
    ...(process.env.REVEAL_E2E_CHROME ? { executablePath: process.env.REVEAL_E2E_CHROME } : {}),
  })

const openPage = async (browser, { viewport = VIEWPORTS[3], init, reducedMotion, jsEnabled = true, routes = [] } = {}) => {
  const ctx = await browser.newContext({
    viewport,
    reducedMotion: reducedMotion || 'no-preference',
    javaScriptEnabled: jsEnabled,
    serviceWorkers: 'block',
  })
  if (init) await ctx.addInitScript(init)
  for (const [glob, handler] of routes) await ctx.route(glob, handler)
  const page = await ctx.newPage()
  const log = { console: [], pageerror: [], requestfailed: [] }
  page.on('console', (m) => {
    if (m.type() === 'error') log.console.push(m.text())
  })
  page.on('pageerror', (e) => log.pageerror.push(e.message))
  page.on('requestfailed', (r) => log.requestfailed.push(`${r.url()} ${r.failure()?.errorText ?? ''}`))
  return { ctx, page, log }
}

// Opacity/state snapshot of every .reveal node plus hero geometry.
const snapshot = (page) =>
  page.evaluate(() => {
    const nodes = [...document.querySelectorAll('.reveal')]
    const hero = document.querySelector('#hero')
    const vh = window.innerHeight
    const intersecting = nodes.filter((n) => {
      const r = n.getBoundingClientRect()
      return r.bottom > 0 && r.top < vh
    })
    return {
      enabledClass: !!document.querySelector('.reveal-enabled'),
      revealCount: nodes.length,
      heroOpacity: hero ? getComputedStyle(hero).opacity : null,
      heroTop: hero ? Math.round(hero.getBoundingClientRect().top) : null,
      heroHeight: hero ? Math.round(hero.getBoundingClientRect().height) : null,
      heroIsVisibleClass: hero ? hero.classList.contains('is-visible') : null,
      hiddenIntersecting: intersecting
        .filter((n) => Number(getComputedStyle(n).opacity) < 0.99)
        .map((n) => n.id || n.className),
      hiddenAll: nodes.filter((n) => Number(getComputedStyle(n).opacity) < 0.99).map((n) => n.id || n.className),
      animationsOnHero: hero ? hero.getAnimations().length : 0,
      fallbackPresent: !!document.getElementById('static-fallback'),
    }
  })

const waitSettled = (page, ms = 1200) => page.waitForTimeout(ms)

// Observer stubs injected before any page script runs.
const INIT = {
  noIO: 'delete window.IntersectionObserver;',
  ctorThrows:
    'window.IntersectionObserver = function () { throw new Error("injected ctor failure") };',
  observeThrows: `(() => {
    const Orig = window.IntersectionObserver;
    window.IntersectionObserver = class extends Orig { observe() { throw new Error("injected observe failure") } };
  })();`,
  noCallbacks: `window.IntersectionObserver = class { constructor(){} observe(){} unobserve(){} disconnect(){} takeRecords(){ return [] } };`,
  track: `(() => {
    window.__io = { created: 0, disconnected: 0 };
    const Orig = window.IntersectionObserver;
    window.IntersectionObserver = class extends Orig {
      constructor(...a) { super(...a); window.__io.created++ }
      disconnect() { window.__io.disconnected++; return super.disconnect() }
    };
  })();`,
}

// ---------- checks ----------
const results = []
const check = async (name, fn) => {
  const started = Date.now()
  try {
    const detail = await fn()
    results.push({ name, status: 'PASS', ms: Date.now() - started, detail: detail ?? null })
    console.log(`PASS  ${name}`)
  } catch (err) {
    results.push({ name, status: 'FAIL', ms: Date.now() - started, error: String(err?.message || err) })
    console.log(`FAIL  ${name}\n      ${String(err?.message || err).split('\n').join('\n      ')}`)
  }
}

const expectHeroVisible = (s, where) => {
  assert.equal(s.heroOpacity, '1', `${where}: hero computed opacity must be 1 (got ${s.heroOpacity}, top=${s.heroTop}, h=${s.heroHeight})`)
  assert.equal(s.hiddenIntersecting.length, 0, `${where}: intersecting reveal nodes still hidden: ${s.hiddenIntersecting.join(', ')}`)
}

const expectNoPageErrors = (log, where) =>
  assert.deepEqual(log.pageerror, [], `${where}: pageerror(s): ${log.pageerror.join(' | ')}`)

const shot = async (page, name) => {
  const file = path.join(OUT, `${LABEL}-${name}.png`)
  await page.screenshot({ path: file, fullPage: false })
  return file
}

const runAll = async (base, browser) => {
  // 1. Hero/reveal visible at load across mobile + the verified 780x380 defect viewport.
  for (const vp of VIEWPORTS) {
    await check(`load-visible[${vpName(vp)}]`, async () => {
      const { ctx, page, log } = await openPage(browser, { viewport: vp })
      try {
        await page.goto(base + '/', { waitUntil: 'load' })
        await page.waitForSelector('#hero')
        await waitSettled(page)
        const s = await snapshot(page)
        assert.equal(s.revealCount, 9, `expected 9 .reveal nodes, got ${s.revealCount}`)
        expectHeroVisible(s, vpName(vp))
        await shot(page, `load-${vpName(vp)}`)
        expectNoPageErrors(log, vpName(vp))
        return { hero: { top: s.heroTop, height: s.heroHeight, opacity: s.heroOpacity }, enabledClass: s.enabledClass }
      } finally {
        await ctx.close()
      }
    })
  }

  // 2. Every reveal section becomes visible as it is scrolled into view (tall sections included).
  await check('scroll-through-reveals-all-visible[390x844]', async () => {
    const { ctx, page, log } = await openPage(browser, { viewport: { width: 390, height: 844 } })
    try {
      await page.goto(base + '/', { waitUntil: 'load' })
      await page.waitForSelector('#hero')
      const height = await page.evaluate(() => document.documentElement.scrollHeight)
      for (let y = 0; y <= height; y += 300) {
        await page.evaluate((yy) => window.scrollTo(0, yy), y)
        await page.waitForTimeout(120)
      }
      await waitSettled(page, 1000)
      const s = await snapshot(page)
      assert.equal(s.hiddenAll.length, 0, `hidden after full scroll: ${s.hiddenAll.join(', ')}`)
      expectNoPageErrors(log, 'scroll')
      return { scrollHeight: height }
    } finally {
      await ctx.close()
    }
  })

  // 3. Degraded observer environments: content must stay visible.
  const degraded = [
    ['no-observer-api', INIT.noIO],
    ['observer-constructor-throws', INIT.ctorThrows],
    ['observer-observe-throws', INIT.observeThrows],
  ]
  for (const [name, init] of degraded) {
    await check(`${name}-content-visible`, async () => {
      const { ctx, page, log } = await openPage(browser, { viewport: { width: 780, height: 380 }, init })
      try {
        await page.goto(base + '/', { waitUntil: 'load' })
        await page.waitForSelector('#hero')
        await waitSettled(page)
        const s = await snapshot(page)
        expectHeroVisible(s, name)
        assert.equal(s.hiddenAll.length, 0, `hidden nodes: ${s.hiddenAll.join(', ')}`)
        assert.equal(s.enabledClass, false, 'reveal-enabled must not be set without a working observer')
        expectNoPageErrors(log, name)
        return { enabledClass: s.enabledClass }
      } finally {
        await ctx.close()
      }
    })
  }

  await check('observer-no-callbacks-watchdog-shows-content', async () => {
    const { ctx, page, log } = await openPage(browser, { viewport: { width: 780, height: 380 }, init: INIT.noCallbacks })
    try {
      await page.goto(base + '/', { waitUntil: 'load' })
      await page.waitForSelector('#hero')
      await page.waitForTimeout(3000)
      const s = await snapshot(page)
      assert.equal(s.hiddenAll.length, 0, `nodes still hidden 3s after load with a silent observer: ${s.hiddenAll.join(', ')}`)
      expectNoPageErrors(log, 'no-callbacks')
      return { enabledClassAfterWatchdog: s.enabledClass }
    } finally {
      await ctx.close()
    }
  })

  // 4. Entry point fallback when the app bundle does not run.
  await check('bundle-blocked-fallback-visible-with-app-cta', async () => {
    const { ctx, page } = await openPage(browser, {
      viewport: { width: 390, height: 844 },
      routes: [['**/assets/index-*.js', (route) => route.abort()]],
    })
    try {
      await page.goto(base + '/', { waitUntil: 'load' })
      await page.waitForTimeout(800)
      const fb = await page.evaluate(() => {
        const el = document.getElementById('static-fallback')
        const cta = el && el.querySelector('a[href="/app/"]')
        const visible = (n) => !!n && getComputedStyle(n).opacity === '1' && n.getBoundingClientRect().height > 0
        return {
          present: !!el,
          visible: visible(el),
          textLen: el ? el.innerText.trim().length : 0,
          appCtaVisible: visible(cta),
          appCtaHref: cta ? cta.getAttribute('href') : null,
        }
      })
      assert.ok(fb.present, 'static fallback missing')
      assert.ok(fb.visible, 'static fallback not visible')
      assert.ok(fb.appCtaVisible, '/app/ CTA not visible in fallback')
      assert.equal(fb.appCtaHref, '/app/')
      await shot(page, 'bundle-blocked-390x844')
      return fb
    } finally {
      await ctx.close()
    }
  })

  await check('boot-pageerror-fallback-visible', async () => {
    const { ctx, page, log } = await openPage(browser, {
      viewport: { width: 390, height: 844 },
      routes: [
        [
          '**/assets/index-*.js',
          (route) =>
            route.fulfill({ status: 200, contentType: 'application/javascript', body: 'throw new Error("injected boot failure")' }),
        ],
      ],
    })
    try {
      await page.goto(base + '/', { waitUntil: 'load' })
      await page.waitForTimeout(800)
      const s = await page.evaluate(() => ({
        fallback: !!document.getElementById('static-fallback'),
        fallbackOpacity: document.getElementById('static-fallback') ? getComputedStyle(document.getElementById('static-fallback')).opacity : null,
        cta: !!document.querySelector('#static-fallback a[href="/app/"]'),
      }))
      assert.ok(log.pageerror.length >= 1, 'expected the injected boot error to surface as pageerror')
      assert.ok(s.fallback && s.fallbackOpacity === '1', `fallback must stay visible after boot error: ${JSON.stringify(s)}`)
      assert.ok(s.cta, '/app/ CTA missing after boot error')
      return { pageerrors: log.pageerror }
    } finally {
      await ctx.close()
    }
  })

  await check('javascript-disabled-fallback-visible', async () => {
    const { ctx, page } = await openPage(browser, { viewport: { width: 360, height: 640 }, jsEnabled: false })
    try {
      await page.goto(base + '/', { waitUntil: 'load' })
      const s = await page.evaluate(() => {
        const el = document.getElementById('static-fallback')
        const cta = el && el.querySelector('a[href="/app/"]')
        return {
          fallback: !!el && getComputedStyle(el).display !== 'none' && getComputedStyle(el).opacity === '1',
          cta: !!cta && cta.getBoundingClientRect().height > 0,
        }
      })
      assert.ok(s.fallback, 'fallback not visible with JS disabled')
      assert.ok(s.cta, '/app/ CTA not visible with JS disabled')
      return s
    } finally {
      await ctx.close()
    }
  })

  await check('app-entry-url-serves-200', async () => {
    const r = await fetch(base + '/app/')
    assert.equal(r.status, 200, `/app/ returned ${r.status}`)
    return { status: r.status }
  })

  await check('fallback-removed-after-successful-mount', async () => {
    const { ctx, page, log } = await openPage(browser, { viewport: { width: 390, height: 844 } })
    try {
      await page.goto(base + '/', { waitUntil: 'load' })
      await page.waitForSelector('.landing')
      await page.waitForTimeout(400)
      const present = await page.evaluate(() => !!document.getElementById('static-fallback'))
      assert.equal(present, false, 'static fallback must be removed once Vue mounted')
      expectNoPageErrors(log, 'mount')
    } finally {
      await ctx.close()
    }
  })

  await check('normal-reload-hero-visible[780x380]', async () => {
    const { ctx, page, log } = await openPage(browser, { viewport: { width: 780, height: 380 } })
    try {
      await page.goto(base + '/', { waitUntil: 'load' })
      await waitSettled(page)
      await page.evaluate(() => window.scrollTo(0, 900))
      await waitSettled(page, 600)
      await page.reload({ waitUntil: 'load' })
      await waitSettled(page)
      await page.evaluate(() => window.scrollTo(0, 0))
      await waitSettled(page, 400)
      expectHeroVisible(await snapshot(page), 'reload')
      expectNoPageErrors(log, 'reload')
    } finally {
      await ctx.close()
    }
  })

  await check('reduced-motion-no-reveal-class-content-visible', async () => {
    const { ctx, page, log } = await openPage(browser, { viewport: { width: 780, height: 380 }, reducedMotion: 'reduce' })
    try {
      await page.goto(base + '/', { waitUntil: 'load' })
      await waitSettled(page, 400)
      const s = await snapshot(page)
      assert.equal(s.enabledClass, false, 'reduced motion must not arm the entrance animation')
      expectHeroVisible(s, 'reduced-motion')
      expectNoPageErrors(log, 'reduced-motion')
    } finally {
      await ctx.close()
    }
  })

  await check('observer-torn-down-on-spa-navigation', async () => {
    const { ctx, page, log } = await openPage(browser, { viewport: { width: 1280, height: 800 }, init: INIT.track })
    try {
      await page.goto(base + '/', { waitUntil: 'load' })
      await waitSettled(page, 400)
      await page.locator('a', { hasText: '服務條款' }).first().click()
      await page.waitForURL('**/terms-of-service')
      await waitSettled(page, 300)
      const io = await page.evaluate(() => window.__io)
      assert.ok(io.created >= 1, 'no observer was created on home')
      assert.equal(io.disconnected, io.created, `observers not torn down: ${JSON.stringify(io)}`)
      expectNoPageErrors(log, 'teardown')
      return io
    } finally {
      await ctx.close()
    }
  })

  await check('forward-back-no-entrance-replay[780x380]', async () => {
    const { ctx, page, log } = await openPage(browser, { viewport: { width: 780, height: 380 } })
    try {
      await page.goto(base + '/', { waitUntil: 'load' })
      await waitSettled(page)
      await page.locator('a', { hasText: '服務條款' }).first().click()
      await page.waitForURL('**/terms-of-service')
      await waitSettled(page, 300)
      await page.goBack({ waitUntil: 'load' })
      await page.waitForSelector('#hero')
      // Sample immediately: a replayed entrance would show a running transition on the hero.
      const early = await snapshot(page)
      assert.equal(early.animationsOnHero, 0, `entrance animation replayed on back (animations=${early.animationsOnHero}, opacity=${early.heroOpacity})`)
      expectHeroVisible(early, 'back')
      await waitSettled(page, 900)
      expectHeroVisible(await snapshot(page), 'back settled')
      await page.goForward({ waitUntil: 'load' })
      await page.waitForURL('**/terms-of-service')
      await page.goBack({ waitUntil: 'load' })
      await page.waitForSelector('#hero')
      const again = await snapshot(page)
      assert.equal(again.animationsOnHero, 0, `second back replayed entrance (animations=${again.animationsOnHero})`)
      expectNoPageErrors(log, 'forward-back')
      return { early: { opacity: early.heroOpacity, animations: early.animationsOnHero } }
    } finally {
      await ctx.close()
    }
  })

  await check('bfcache-persisted-restore-no-replay[780x380]', async () => {
    const { ctx, page, log } = await openPage(browser, { viewport: { width: 780, height: 380 } })
    try {
      await page.goto(base + '/', { waitUntil: 'load' })
      await waitSettled(page)
      await page.evaluate(() => {
        window.__marker = 'alive'
      })
      await page.goto(base + '/privacy-policy', { waitUntil: 'load' })
      await page.goBack({ waitUntil: 'load' })
      await page.waitForSelector('#hero')
      const restored = await page.evaluate(() => window.__marker === 'alive')
      // If the document was not preserved (no BFCache in this run) this is a fresh load whose first
      // entrance is legitimate; let it settle so the check below only sees replay caused by pageshow.
      await waitSettled(page, 1500)
      await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })))
      await waitSettled(page, 200)
      const s = await snapshot(page)
      assert.equal(s.animationsOnHero, 0, `hero animating after pageshow(persisted) (animations=${s.animationsOnHero})`)
      expectHeroVisible(s, 'bfcache')
      expectNoPageErrors(log, 'bfcache')
      return { documentPreserved: restored }
    } finally {
      await ctx.close()
    }
  })
}

// ---------- main ----------
const main = async () => {
  const port = await freePort()
  const base = `http://127.0.0.1:${port}`
  execFileSync(process.execPath, [path.join(root, 'node_modules/vite/bin/vite.js'), 'build'], { cwd: root, stdio: 'inherit' })
  const preview = spawn(
    process.execPath,
    [path.join(root, 'node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
    { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] },
  )
  let previewLog = ''
  preview.stdout.on('data', (d) => (previewLog += d))
  preview.stderr.on('data', (d) => (previewLog += d))
  let browser
  try {
    await waitHttp(base + '/')
    browser = await launchBrowser()
    const version = browser.version()
    console.log(`BROWSER chromium ${version} base=${base} label=${LABEL}`)
    await runAll(base, browser)
  } finally {
    if (browser) await browser.close()
    preview.kill('SIGTERM')
  }
  const failed = results.filter((r) => r.status === 'FAIL')
  writeFileSync(path.join(OUT, `${LABEL}-results.json`), JSON.stringify({ label: LABEL, results }, null, 2))
  console.log(`\nSUMMARY total=${results.length} pass=${results.length - failed.length} fail=${failed.length} evidence=${OUT}`)
  if (failed.length) process.exitCode = 1
}

main().catch((err) => {
  console.error(err)
  process.exitCode = 2
})
