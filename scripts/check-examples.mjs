/**
 * Type-checks the examples agents copy from, in the English form the docs publish:
 *
 *   components/<slug>   every `code` of src/docs/examples/demos/<slug>.tsx
 *   cards/<slug>        the preview in src/docs/examples/card-previews/<slug>.tsx, as a module
 *   blocks/<slug>       the `tsx` blocks of public/llms/blocks/<slug>.md (usage generated from the props)
 *   pages/<slug>        the `tsx` blocks of public/llms/pages/<slug>.md
 *
 * An example that names a prop, a part or a variable that does not exist fails here instead of in
 * the project of whoever copied it.
 *
 *   node scripts/check-examples.mjs                          everything
 *   node scripts/check-examples.mjs components/drawer cards/metric-card
 *
 * Each example is written to .cache/examples/<kind>/<slug>/<id>.tsx and checked with the
 * repository's tsconfig, so `@/components/...` resolves to the registry source.
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { readCardExample, readDemoExamples } from './build/examples.mjs'

const require = createRequire(import.meta.url)
const ts = require('typescript')
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DOCS = path.join(ROOT, 'public/llms')
const REG = path.join(ROOT, 'registry/glaze')
const OUT = path.join(ROOT, '.cache/examples')

const slugsOf = (folder) =>
  fs.readdirSync(path.join(REG, folder)).filter((n) => n.endsWith('.tsx')).map((n) => n.slice(0, -4)).sort()

/** `tsx` code blocks of a generated page that are whole modules (they import what they use). */
function fencedModules(kind, slug) {
  const file = path.join(DOCS, kind, `${slug}.md`)
  if (!fs.existsSync(file)) throw new Error(`public/llms/${kind}/${slug}.md is missing. Run \`pnpm run build:registry\` first.`)
  const lines = fs.readFileSync(file, 'utf8').split('\n')
  const out = []
  let start = -1
  for (let i = 0; i < lines.length; i++) {
    if (start === -1 && /^```tsx\s*$/.test(lines[i])) start = i + 1
    else if (start !== -1 && /^```\s*$/.test(lines[i])) {
      const code = lines.slice(start, i).join('\n')
      if (/^import /m.test(code)) out.push({ id: `line-${start + 1}`, code })
      start = -1
    }
  }
  return out
}

const KINDS = {
  components: {
    slugs: () => slugsOf('ui'),
    examples: (slug) => readDemoExamples(slug),
    source: (slug) => `src/docs/examples/demos/${slug}.tsx`,
  },
  cards: {
    slugs: () => slugsOf('cards'),
    examples: (slug) => [{ id: 'preview', code: readCardExample(slug) }],
    source: (slug) => `src/docs/examples/card-previews/${slug}.tsx`,
  },
  blocks: {
    slugs: () => slugsOf('blocks'),
    examples: (slug) => fencedModules('blocks', slug),
    source: (slug) => `public/llms/blocks/${slug}.md (generated from the props of registry/glaze/blocks/${slug}.tsx)`,
  },
  pages: {
    slugs: () => fs.readdirSync(path.join(DOCS, 'pages')).filter((n) => n.endsWith('.md')).map((n) => n.slice(0, -3)).sort(),
    examples: (slug) => fencedModules('pages', slug),
    source: (slug) => `public/llms/pages/${slug}.md (generated)`,
  },
}

function collect(targets) {
  const wanted = targets.length ? new Set(targets) : null
  const examples = []
  for (const [kind, def] of Object.entries(KINDS)) {
    for (const slug of def.slugs()) {
      if (wanted && !wanted.has(`${kind}/${slug}`)) continue
      for (const ex of def.examples(slug)) examples.push({ kind, slug, id: ex.id, code: ex.code })
    }
  }
  return examples
}

function main() {
  const examples = collect(process.argv.slice(2))
  if (!examples.length) throw new Error('No examples match. Targets look like `components/drawer` or `cards/metric-card`.')

  fs.rmSync(OUT, { recursive: true, force: true })
  const byFile = new Map()
  for (const ex of examples) {
    const file = path.join(OUT, ex.kind, ex.slug, `${ex.id}.tsx`)
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, `${ex.code}\n`, 'utf8')
    byFile.set(file, ex)
  }

  const config = ts.getParsedCommandLineOfConfigFile(path.join(ROOT, 'tsconfig.json'), {}, {
    ...ts.sys,
    onUnRecoverableConfigFileDiagnostic: (d) => {
      throw new Error(ts.flattenDiagnosticMessageText(d.messageText, '\n'))
    },
  })
  const ambient = config.fileNames.filter((f) => f.endsWith('.d.ts'))
  const program = ts.createProgram({
    rootNames: [...byFile.keys(), ...ambient],
    options: {
      ...config.options,
      noEmit: true,
      // What a copied example has to satisfy is the API, not this repository's stricter lint-like options
      noUnusedLocals: false,
      noUnusedParameters: false,
      verbatimModuleSyntax: false,
      // Pages install to components/pages/, which this repository has no alias for
      paths: { ...config.options.paths, '@/components/pages/*': ['./registry/glaze/pages/*'] },
    },
  })

  const problems = []
  for (const [file, ex] of byFile) {
    const sf = program.getSourceFile(file)
    for (const d of [...program.getSyntacticDiagnostics(sf), ...program.getSemanticDiagnostics(sf)]) {
      const { line } = d.start === undefined ? { line: 0 } : sf.getLineAndCharacterOfPosition(d.start)
      problems.push({ ex, line: line + 1, text: ts.flattenDiagnosticMessageText(d.messageText, ' ').slice(0, 220) })
    }
  }

  if (problems.length) {
    let current = ''
    for (const p of problems) {
      const where = `${p.ex.kind}/${p.ex.slug}`
      if (where !== current) console.log(`\n${(current = where)}   ← ${KINDS[p.ex.kind].source(p.ex.slug)}`)
      console.log(`  ${p.ex.id}:${p.line}  ${p.text}`)
    }
    const pages = new Set(problems.map((p) => `${p.ex.kind}/${p.ex.slug}`))
    console.log(`\n${problems.length} type errors in the examples of ${pages.size} items (${examples.length} examples checked; the code is in .cache/examples/)`)
    process.exit(1)
  }
  console.log(`check-examples: ${examples.length} examples, no type errors`)
}

main()
