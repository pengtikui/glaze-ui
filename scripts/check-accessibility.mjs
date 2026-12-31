/**
 * Run after pnpm run build and pnpm exec playwright install chromium.
 * pnpm run check:a11y scans the built site. --smoke runs the interaction checks alone,
 * --tones only counts the card colors of blocks and pages.
 */
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { readdir, readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { availableParallelism } from 'node:os'
import { extname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { checkInteractions } from './accessibility/interactions.mjs'

const root = fileURLToPath(new URL('../dist/client/', import.meta.url))
const files = await readdir(root, { recursive: true })
const urls = files
  .map((file) => '/' + file.split(sep).join('/'))
  .filter((file) => /^\/(?:zh-CN|en|view)\/.*index\.html$/.test(file))
  .map((file) => file.slice(0, -'index.html'.length))
  .flatMap((url) => url.startsWith('/view/') ? [url, url + '?lang=en'] : [url])
urls.push('/zh-CN/404/', '/en/404/')
assert(urls.includes('/zh-CN/') && urls.includes('/en/'), 'Run pnpm run build before checking accessibility.')

const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2',
}
const server = createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
    const file = resolve(root, '.' + path, path.endsWith('/') ? 'index.html' : '')
    if (!file.startsWith(root)) throw new Error('Outside build')
    const content = await readFile(file)
    response.writeHead(200, {
      'Content-Type': mime[extname(file)] ?? 'application/octet-stream',
      'Cache-Control': 'public, max-age=3600',
    })
    response.end(content)
  } catch {
    response.writeHead(404, { 'Content-Type': mime['.html'] })
    response.end(await readFile(root + '404.html'))
  }
})

const tonesOnly = process.argv.includes('--tones')
const axePath = fileURLToPath(import.meta.resolve('axe-core/axe.min.js'))
const desktop = { width: 1440, height: 940 }
let pages = 0
let tabs = 0
let failures = 0

function report(...args) {
  failures++
  console.error(...args)
}

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const transitions = document.getAnimations().filter((a) => a instanceof CSSTransition && a.playState === 'running')
    await Promise.race([
      Promise.allSettled(transitions.map((animation) => animation.finished)),
      new Promise((resolve) => setTimeout(resolve, 1000)),
    ])
  })
}

async function load(page, url) {
  const response = await page.goto(url, { waitUntil: 'domcontentloaded' })
  assert.equal(response.status(), url.endsWith('/404/') ? 404 : 200, url)
  if (url.startsWith('/view/')) {
    await page.waitForFunction(() => {
      const preview = document.querySelector('astro-island:not([ssr])')
      return preview?.querySelector('[data-slot]') && document.body.innerText.trim().length > 0
    })
  } else {
    // Wait for Astro to register visible islands before scrolling. Slow imports and
    // layout shifts can otherwise leave an example outside the observer's viewport.
    await page.waitForFunction(() => !document.querySelector('astro-island[component-export="HeaderActionsIsland"][ssr]'))
    await page.waitForFunction(() => {
      const demo = document.querySelector('astro-island[component-export="ComponentDemoIsland"][ssr]')
      if (!demo) return true
      const target = demo.querySelector('div') ?? demo.parentElement
      target.scrollIntoView({ block: 'center', behavior: 'instant' })
      return false
    }, undefined, { polling: 80 })
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await page.waitForFunction(() => !document.querySelector('astro-island[ssr]:not([component-export="MobileNavIsland"])'))
  }
  // Allow the graph layout worker and the first screen of lazy previews to finish.
  await page.waitForTimeout(/topology|network|\/(?:blocks|cards)\/$/.test(url) ? 900 : 120)
  await settle(page)
}

async function scan(page, name, contrastOnly = false) {
  const issues = await page.evaluate(async (contrastOnly) => {
    const { violations } = await window.axe.run(document, {
      runOnly: contrastOnly
        ? { type: 'rule', values: ['color-contrast'] }
        : { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      // Every standalone preview is scanned directly in both languages.
      iframes: false,
      resultTypes: ['violations'],
    })
    return violations.flatMap(({ id, nodes }) => nodes.map((node) => [id, node.target.join(' '), node.failureSummary]))
  }, contrastOnly)
  for (const issue of issues) report(name, ...issue)
}

const PASTELS = ['sky', 'mint', 'peach', 'lilac', 'rose', 'lemon', 'aqua', 'periwinkle', 'coral']
// In a block these mark a state (healthy, warning, failure) next to the accent
const STATUS_HUES = ['mint', 'peach', 'coral']
const MAX_PASTELS = 3
const MAX_DEEP = 2

/** Card colors on screen: pages keep to three pastel families, blocks to the accent and status hues. */
async function checkTones(page, name, url) {
  const kind = /^\/view\/(pages|blocks)\/[^?]*$/.exec(url)?.[1]
  if (!kind) return
  const { families, deep } = await page.evaluate((pastels) => {
    const families = new Set()
    let deep = 0
    for (const tile of document.querySelectorAll('[data-tone][style*="--tile-bg"]')) {
      if (!tile.checkVisibility()) continue
      let tone = tile.dataset.tone
      if (tone === 'white') continue
      if (tone === 'ink' || tone.endsWith('-dark')) {
        deep++
        continue
      }
      if (tone === 'accent') {
        // The accent is one of the nine families unless the app brought its own scale
        const style = getComputedStyle(tile)
        const value = (hue) => style.getPropertyValue(`--glaze-${hue}-500`).trim().toLowerCase()
        tone = pastels.find((hue) => value(hue) === value('accent')) ?? 'accent'
      }
      families.add(tone)
    }
    return { families: [...families].sort(), deep }
  }, PASTELS)
  if (process.env.GLAZE_TONES_DEBUG) console.log('TONES', name, families.join(','), 'deep=' + deep)
  if (kind === 'pages' && families.length > MAX_PASTELS) {
    report(name, 'card colors', `${families.length} pastel families on one screen (${families.join(', ')}); keep to ${MAX_PASTELS}`)
  }
  if (deep > MAX_DEEP) report(name, 'card colors', `${deep} deep cards on one screen; keep to ${MAX_DEEP}`)
  if (kind === 'blocks') {
    const accent = await page.evaluate((pastels) => {
      const style = getComputedStyle(document.querySelector('[data-tone]') ?? document.body)
      const value = (hue) => style.getPropertyValue(`--glaze-${hue}-500`).trim().toLowerCase()
      return pastels.find((hue) => value(hue) === value('accent')) ?? 'accent'
    }, PASTELS)
    const extra = families.filter((hue) => hue !== accent && !STATUS_HUES.includes(hue))
    if (extra.length) {
      report(name, 'card colors', `block cards use ${extra.join(', ')}; use white, accent, one deep card, or a status hue`)
    }
  }
}

async function scanTabs(page, url, visit) {
  const groups = page.locator('[role=tablist]')
  // Visit inner tab sets before changing any outer tab panels.
  for (let i = await groups.count() - 1; i >= 0; i--) {
    const group = groups.nth(i)
    if (!await group.isVisible()) continue
    const items = group.locator('[role=tab]')
    const selected = await items.evaluateAll((list) => list.findIndex((tab) => tab.ariaSelected === 'true'))
    for (let j = 0; j < await items.count(); j++) {
      const tab = items.nth(j)
      if (j === selected || !await tab.isVisible() || !await tab.isEnabled()) continue
      const label = await tab.innerText() || await tab.getAttribute('aria-label')
      await tab.press('Enter')
      await page.waitForTimeout(320)
      await settle(page)
      assert.equal(await tab.getAttribute('aria-selected'), 'true', `${url} ${label}`)
      await visit(`${url} [${i}/${j} ${label}]`)
      tabs++
    }
    if (selected >= 0 && await items.nth(selected).getAttribute('aria-selected') !== 'true') {
      await items.nth(selected).press('Enter')
      await settle(page)
    }
  }
}

async function checkPage(page, url) {
  await load(page, url)
  await checkTones(page, url, url)
  if (tonesOnly) {
    await scanTabs(page, url, (name) => checkTones(page, name, url))
    return
  }
  await page.addScriptTag({ path: axePath })
  await scan(page, url)
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.waitForTimeout(250)
  await settle(page)
  assert(await page.locator('html.dark').count(), 'Dark mode did not activate')
  await scan(page, url + ' [dark]', true)
  await page.emulateMedia({ colorScheme: 'light' })
  await settle(page)
  if (url.startsWith('/view/')) {
    await scanTabs(page, url, async (name) => {
      await scan(page, name)
      await checkTones(page, name, url)
    })
  }
  await page.setViewportSize({ width: 320, height: 800 })
  await page.waitForTimeout(300)
  await settle(page)
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  if (await overflow() > 0) {
    // A chart may still be using its previous measured width. Verify with a fresh narrow load.
    await load(page, url)
    await page.waitForTimeout(400)
    const extra = await overflow()
    if (extra > 0) report(url, 'horizontal overflow', extra)
  }
  await page.setViewportSize(desktop)
}

const browser = await chromium.launch({
  args: ['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],
})
try {
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const context = await browser.newContext({
    baseURL: `http://127.0.0.1:${server.address().port}`,
    viewport: desktop,
    reducedMotion: 'reduce',
    colorScheme: 'light',
    locale: 'zh-CN',
  })
  context.setDefaultTimeout(12000)
  context.on('page', (page) => page.on('pageerror', (error) => report(page.url(), error.message)))
  if (!tonesOnly) await checkInteractions(context, load)
  if (!process.argv.includes('--smoke')) {
    const queue = tonesOnly ? urls.filter((url) => /^\/view\/(pages|blocks)\/[^?]*$/.test(url)) : [...urls]
    const worker = async () => {
      let page = await context.newPage()
      while (queue.length) {
        const url = queue.shift()
        try {
          await checkPage(page, url)
          if (++pages % 100 === 0) console.log(`${pages}/${urls.length} pages`)
        } catch (error) {
          report(url, error.message)
          await page.close()
          page = await context.newPage()
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(8, availableParallelism()) }, worker))
    console.log(`Scanned ${pages}/${urls.length} pages and ${tabs} additional tab states.`)
  }
  if (failures) {
    console.error(`${failures} findings or scan errors. Review the affected pages.`)
    process.exitCode = 1
  }
} finally {
  await browser.close()
  server.close()
}
