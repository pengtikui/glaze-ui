/**
 * Lucide publishes its categories on lucide.dev but not in the npm packages. This script saves the
 * first category of every icon, which the /icons page uses for its category rail.
 * Run after upgrading lucide-react: node scripts/sync-lucide-categories.mjs
 */
import fs from 'node:fs'
import path from 'node:path'

const OUT = path.resolve(new URL('..', import.meta.url).pathname, 'src/docs/data/lucide-categories.json')

const res = await fetch('https://lucide.dev/api/categories')
if (!res.ok) throw new Error(`lucide.dev/api/categories: HTTP ${res.status}`)
const byIcon = await res.json()

const byCategory = {}
for (const [icon, categories] of Object.entries(byIcon)) {
  ;(byCategory[categories[0] ?? 'other'] ??= []).push(icon)
}
const lines = Object.keys(byCategory)
  .sort()
  .map((c) => `  ${JSON.stringify(c)}: ${JSON.stringify(byCategory[c].sort().join(' '))}`)
fs.writeFileSync(OUT, `{\n${lines.join(',\n')}\n}\n`)
console.log(`Saved ${Object.keys(byIcon).length} Lucide icons in ${lines.length} categories -> ${OUT}`)
