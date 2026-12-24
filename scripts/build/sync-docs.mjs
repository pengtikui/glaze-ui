// Hand-written files that quote facts the build knows: item counts, the agent rules, the rule table.
// The build writes those parts, so they cannot go stale.
//
//   regions   text between `<!-- generated:<name> -->` and `<!-- /generated:<name> -->`
//             (`// <generated:<name>>` and `// </generated:<name>>` in TypeScript)
//   counts    the numbers captured by the patterns in COUNT_SITES

import fs from 'node:fs'
import path from 'node:path'

const MARKDOWN_MARKERS = { open: (name) => `<!-- generated:${name} -->`, close: (name) => `<!-- /generated:${name} -->` }
/** Markers for a region inside a TypeScript file. */
export const TS_MARKERS = { open: (name) => `// <generated:${name}>`, close: (name) => `// </generated:${name}>` }

/** Replace generated regions of a hand-written file. Every region must have its markers in the file. */
export function syncRegions(file, regions, markers = MARKDOWN_MARKERS) {
  const before = fs.readFileSync(file, 'utf8')
  let text = before
  for (const [name, content] of Object.entries(regions)) {
    const open = markers.open(name)
    const close = markers.close(name)
    const start = text.indexOf(open)
    const end = text.indexOf(close)
    if (start === -1 || end === -1 || end < start) throw new Error(`${file}: markers for generated region "${name}" not found`)
    text = `${text.slice(0, start + open.length)}\n${content.trim()}\n${text.slice(end)}`
  }
  if (text !== before) fs.writeFileSync(file, text, 'utf8')
}

/**
 * Where item counts are written by hand. Named groups `ui`, `cards`, `blocks`, `pages` capture the
 * digits to keep in sync. A pattern that stops matching fails the build: update it with the text.
 */
const COUNT_SITES = [
  { file: 'package.json', pattern: /(?<cards>\d+) cards, (?<blocks>\d+) blocks, (?<pages>\d+) pages/ },
  { file: 'README.md', pattern: /\| 组件 \| (?<ui>\d+) \|/ },
  { file: 'README.md', pattern: /\| 卡片 \| (?<cards>\d+) \|/ },
  { file: 'README.md', pattern: /\| 区块 \| (?<blocks>\d+) \|/ },
  { file: 'README.md', pattern: /\| 页面 \| (?<pages>\d+) \|/ },
  { file: 'README.md', pattern: /— (?<ui>\d+) 个组件/ },
  { file: 'README.md', pattern: /— (?<cards>\d+) 张卡片/ },
  { file: 'README.md', pattern: /— (?<blocks>\d+) 个区块/ },
  { file: 'README.md', pattern: /— (?<pages>\d+) 个页面/ },
  { file: 'docs/registry-publishing.md', pattern: /(?<cards>\d+) 张业务卡片、(?<blocks>\d+) 个区块 与 (?<pages>\d+) 个完整页面/ },
  { file: 'docs/registry-publishing.md', pattern: /(?<ui>\d+) 个 `registry:ui`/ },
  { file: 'docs/registry-publishing.md', pattern: /(?<cards>\d+) 个 `registry:component`/ },
  { file: 'docs/registry-publishing.md', pattern: /(?<blocks>\d+) 个 `registry:block`：/ },
  { file: 'docs/registry-publishing.md', pattern: /(?<pages>\d+) 个 `registry:block` 整页示例/ },
  { file: 'src/content/docs/zh-CN/index.md', pattern: /\[组件\]\([^)]*\) \| (?<ui>\d+) \|/ },
  { file: 'src/content/docs/zh-CN/index.md', pattern: /\[卡片\]\([^)]*\) \| (?<cards>\d+) \|/ },
  { file: 'src/content/docs/zh-CN/index.md', pattern: /\[区块\]\([^)]*\) \| (?<blocks>\d+) \|/ },
  { file: 'src/content/docs/zh-CN/index.md', pattern: /\[页面\]\([^)]*\) \| (?<pages>\d+) \|/ },
  { file: 'src/content/docs/en/index.md', pattern: /\[Components\]\([^)]*\) \| (?<ui>\d+) \|/ },
  { file: 'src/content/docs/en/index.md', pattern: /\[Cards\]\([^)]*\) \| (?<cards>\d+) \|/ },
  { file: 'src/content/docs/en/index.md', pattern: /\[Blocks\]\([^)]*\) \| (?<blocks>\d+) \|/ },
  { file: 'src/content/docs/en/index.md', pattern: /\[Pages\]\([^)]*\) \| (?<pages>\d+) \|/ },
  { file: 'AGENTS.md', pattern: /ui\/\*\.tsx\s+(?<ui>\d+) 个基础组件/ },
  { file: 'AGENTS.md', pattern: /cards\/\*\.tsx\s+(?<cards>\d+) 张卡片/ },
  { file: 'AGENTS.md', pattern: /blocks\/\*\.tsx\s+(?<blocks>\d+) 个区块/ },
  { file: 'AGENTS.md', pattern: /pages\/\*\.tsx\s+(?<pages>\d+) 个页面/ },
]

/** Write the current counts into every site. */
export function syncCounts(root, counts) {
  const byFile = Map.groupBy(COUNT_SITES, (site) => site.file)
  for (const [rel, sites] of byFile) {
    const file = path.join(root, rel)
    const before = fs.readFileSync(file, 'utf8')
    let text = before
    for (const site of sites) {
      const match = new RegExp(site.pattern.source, 'd').exec(text)
      if (!match) throw new Error(`${rel}: the count pattern ${site.pattern} no longer matches. Update COUNT_SITES in scripts/build/sync-docs.mjs.`)
      const edits = Object.entries(match.indices.groups)
        .filter(([, range]) => range)
        .map(([kind, [start, end]]) => ({ start, end, value: String(counts[kind]) }))
        .sort((a, b) => b.start - a.start)
      for (const e of edits) text = text.slice(0, e.start) + e.value + text.slice(e.end)
    }
    if (text !== before) fs.writeFileSync(file, text, 'utf8')
  }
}

/**
 * Counts written somewhere COUNT_SITES does not know about: a number of 20 or more next to
 * "components / cards / blocks / pages" (or the Chinese words) that is not the current count.
 */
export function findStaleCounts(root, counts, files) {
  const KINDS = [
    { kind: 'ui', re: /(\d{2,})\s*(?:个\s*)?(?:基础组件|组件|UI [Cc]omponents|[Cc]omponents\b)/g },
    { kind: 'cards', re: /(\d{2,})\s*(?:张\s*)?(?:业务卡片|卡片|(?:specialized |Bento )?[Cc]ards\b)/g },
    { kind: 'blocks', re: /(\d{2,})\s*(?:个\s*)?(?:区块|(?:reusable |business )?[Bb]locks\b)/g },
    { kind: 'pages', re: /(\d{2,})\s*(?:个\s*)?(?:完整页面|页面|(?:full |application )?[Pp]ages\b)/g },
    { kind: 'pages', re: /Pages\s*\((\d{2,})\)/g },
    { kind: 'blocks', re: /Blocks\s*\((\d{2,})\)/g },
    { kind: 'cards', re: /Cards\s*\((\d{2,})\)/g },
    { kind: 'ui', re: /UI(?: Components)?\s*\((\d{2,})\)/g },
  ]
  const stale = []
  for (const rel of files) {
    const text = fs.readFileSync(path.join(root, rel), 'utf8')
    text.split('\n').forEach((line, i) => {
      for (const { kind, re } of KINDS) {
        for (const m of line.matchAll(re)) {
          const n = Number(m[1])
          if (n >= 20 && n !== counts[kind]) stale.push(`${rel}:${i + 1}  "${m[0]}" but there are ${counts[kind]} ${kind}`)
        }
      }
    })
  }
  return stale
}
