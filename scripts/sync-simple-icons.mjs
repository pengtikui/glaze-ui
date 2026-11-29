#!/usr/bin/env node
/**
 * Fetches official brand SVGs & brand hex colors from Simple Icons (v16.39.0)
 * and saves both the raw SVG files (registry/glaze/assets/simple-icons/*.svg)
 * and a typed TypeScript path module (registry/glaze/lib/social-icons.ts).
 */
import fs from 'node:fs'
import path from 'node:path'

const VERSION = '16.39.0'
const ROOT = path.resolve(new URL('..', import.meta.url).pathname)
const SVG_DIR = path.join(ROOT, 'registry/glaze/assets/simple-icons')
const TS_OUT = path.join(ROOT, 'registry/glaze/lib/social-icons.ts')

const SIMPLE_ICON_SLUGS = [
  // Global Social & Messaging
  'x',
  'instagram',
  'threads',
  'facebook',
  'tiktok',
  'snapchat',
  'pinterest',
  'reddit',
  'mastodon',
  'bluesky',
  'tumblr',
  'discord',
  'telegram',
  'whatsapp',
  'messenger',
  'line',
  // China & Asia Platforms
  'wechat',
  'xiaohongshu',
  'bilibili',
  'sinaweibo',
  'zhihu',
  'juejin',
  'douban',
  'neteasecloudmusic',
  'qq',
  'kuaishou',
  'afdian',
  'gitee',
  'csdn',
  // Developer & Design Communities
  'github',
  'gitlab',
  'dribbble',
  'behance',
  'figma',
  'framer',
  'devdotto',
  'stackoverflow',
  'notion',
  'sketch',
  'webflow',
  'artstation',
  'deviantart',
  'unsplash',
  'vsco',
  'producthunt',
  'huggingface',
  'linear',
  'ycombinator',
  // Video, Audio, Streaming & Gaming
  'youtube',
  'twitch',
  'spotify',
  'applemusic',
  'applepodcasts',
  'soundcloud',
  'tidal',
  'lastdotfm',
  'bandcamp',
  'vimeo',
  'letterboxd',
  'steam',
  // Publishing, Support & App Stores
  'medium',
  'substack',
  'patreon',
  'goodreads',
  'buymeacoffee',
  'kofi',
  'gumroad',
  'rss',
  'appstore',
  'googleplay',
]

function deriveSlug(ic) {
  if (ic.slug) return ic.slug
  return ic.title
    .toLowerCase()
    .replace(/\+/g, 'plus')
    .replace(/\./g, 'dot')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]/g, '')
}

async function main() {
  fs.mkdirSync(SVG_DIR, { recursive: true })

  const metaRes = await fetch(`https://unpkg.com/simple-icons@${VERSION}/data/simple-icons.json`)
  if (!metaRes.ok) throw new Error(`Failed to fetch simple-icons.json: ${metaRes.status}`)
  const metaJson = await metaRes.json()
  const iconList = Array.isArray(metaJson) ? metaJson : metaJson.icons
  const metaBySlug = new Map()
  for (const ic of iconList) {
    metaBySlug.set(deriveSlug(ic), ic)
  }

  const records = {}
  const concurrency = 12
  const queue = [...SIMPLE_ICON_SLUGS]

  async function worker() {
    while (queue.length > 0) {
      const slug = queue.shift()
      const meta = metaBySlug.get(slug)
      if (!meta) {
        throw new Error(`Slug not found in simple-icons@${VERSION}: ${slug}`)
      }
      const svgUrl = `https://unpkg.com/simple-icons@${VERSION}/icons/${slug}.svg`
      const svgRes = await fetch(svgUrl)
      if (!svgRes.ok) {
        throw new Error(`Failed to fetch SVG for ${slug}: ${svgRes.status}`)
      }
      const svgText = await svgRes.text()
      fs.writeFileSync(path.join(SVG_DIR, `${slug}.svg`), svgText.trim() + '\n', 'utf8')

      const pathMatch = svgText.match(/<path\s+d="([^"]+)"/)
      if (!pathMatch) {
        throw new Error(`Could not extract <path d="..."> from ${slug}.svg`)
      }
      records[slug] = {
        slug,
        title: meta.title,
        hex: `#${meta.hex}`,
        path: pathMatch[1],
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()))

  const orderedEntries = SIMPLE_ICON_SLUGS.map((slug) => records[slug])

  const tsLines = [
    `/**`,
    ` * Official brand SVG paths & brand hex colors synced from simple-icons@${VERSION}.`,
    ` * Raw SVG files are also stored in registry/glaze/assets/simple-icons/*.svg.`,
    ` * Regenerate via: node scripts/sync-simple-icons.mjs`,
    ` */`,
    ``,
    `export interface SimpleIconData {`,
    `  slug: string`,
    `  title: string`,
    `  hex: string`,
    `  path: string`,
    `}`,
    ``,
    `export type SimpleIconSlug =`,
    ...orderedEntries.map((e) => `  | '${e.slug}'`),
    ``,
    `export const SIMPLE_ICONS: Record<SimpleIconSlug, SimpleIconData> = {`,
    ...orderedEntries.map(
      (e) =>
        `  '${e.slug}': { slug: '${e.slug}', title: ${JSON.stringify(e.title)}, hex: '${e.hex}', path: ${JSON.stringify(e.path)} },`,
    ),
    `}`,
    ``,
  ]

  fs.writeFileSync(TS_OUT, tsLines.join('\n'), 'utf8')
  console.log(`Synced ${orderedEntries.length} official Simple Icons (v${VERSION}) -> ${SVG_DIR} & ${TS_OUT}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
