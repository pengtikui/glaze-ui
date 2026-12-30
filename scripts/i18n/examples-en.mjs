/**
 * English sample data for the docs site previews.
 *
 * Component demos (`src/docs/examples/**`), cards (`registry/glaze/cards/*`), blocks
 * (`registry/glaze/blocks/*`), pages (`registry/glaze/pages/*`) and the built-in copy of ui
 * components and a few lib modules are written in Chinese. English pages import the same modules
 * with a `.en` suffix (`@/docs/examples/card-preview-loaders.en`); the Vite plugin below loads the
 * original file, swaps every Chinese snippet for its English entry from
 * `scripts/i18n/examples-en/<group>/<file>.json`, and points the module's own card / block /
 * demo / ui / lib imports at their `.en` twins. The Chinese sources stay untouched.
 *
 * Dictionaries map an exact source substring to its replacement, applied longest first.
 * Usually the key is a run of Chinese text (`"系统状态": "System status"`); use a longer key
 * when English needs a different word order (`"已选 ${count} 项": "${count} selected"`).
 *
 * CLI:
 *   node scripts/i18n/examples-en.mjs report [file|dir ...]   untranslated runs per file
 *   node scripts/i18n/examples-en.mjs todo <file>             JSON skeleton of missing runs
 *   node scripts/i18n/examples-en.mjs check                    exit 1 if anything is missing
 *                                                              (also checks scripts/i18n/api-zh.json,
 *                                                              and dictionaries whose source is gone)
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const DICT_ROOT = path.join(ROOT, 'scripts/i18n/examples-en')

/**
 * Source trees that have English twins, mapped to their dictionary folder. `dict: null` trees
 * (docs pages that are already localized) get twins only so their card / block imports switch
 * to English; they have no dictionary and are skipped by the coverage check.
 */
const GROUPS = [
  { dir: 'src/docs/examples/demos', dict: 'demos' },
  { dir: 'src/docs/examples/card-previews', dict: 'card-previews' },
  { dir: 'src/docs/examples', dict: '' },
  { dir: 'registry/glaze/cards', dict: 'cards' },
  { dir: 'registry/glaze/blocks', dict: 'blocks' },
  { dir: 'registry/glaze/pages', dict: 'pages' },
  { dir: 'src/docs/pages', dict: null },
  // UI components carry built-in copy (labels, aria text, date-fns `zhCN`). The whole tree is
  // twinned so a component and the parts that read its React context always come from the same
  // copy. Toast and Tooltip stay shared: their providers live in GlazeProviders.
  { dir: 'registry/glaze/ui', dict: 'ui', twinExclude: ['toast.tsx', 'tooltip.tsx'] },
  // Data modules with Chinese labels (status names, social platforms, topology kinds), and the
  // shared parts of the date pickers with their copy and date-fns `zhCN`.
  {
    dir: 'registry/glaze/lib',
    dict: 'lib',
    twinOnly: ['social.ts', 'tokens.ts', 'topology.ts', 'date-picker-root.tsx', 'date-picker-grid.tsx'],
  },
]
// `twinOnly` / `twinExclude` decide which files get an English module on the docs site. Every file
// of a registry tree still has a dictionary: the registry publishes the English text of all of them.

const CJK = /[\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]/
const CJK_RUN =
  /[\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef](?:[^'"`{}<>\n]*[\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef])?/g

/** Imports inside an English module that are rewritten to their `.en` twin. */
const TWIN_SPEC =
  /^(?:@\/components\/(?:cards|blocks|ui)\/[\w-]+|@\/registry\/glaze\/pages\/[\w-]+|@\/lib\/[\w-]+|@\/docs\/examples\/(?:(?:demos|card-previews)\/)?[\w-]+|\.{1,2}\/(?:(?:demos|card-previews)\/)?[\w-]+)$/
const TWIN_SKIP = new Set(['types'])

let ts
function getTs() {
  ts ??= require(path.join(ROOT, 'node_modules/typescript'))
  return ts
}

function groupFor(absFile) {
  const rel = path.relative(ROOT, absFile).split(path.sep).join('/')
  for (const g of GROUPS) {
    const prefix = `${g.dir}/`
    const name = rel.slice(prefix.length)
    if (!rel.startsWith(prefix) || name.includes('/')) continue
    const twin = !(g.twinOnly && !g.twinOnly.includes(name)) && !g.twinExclude?.includes(name)
    return { ...g, rel, twin }
  }
  return null
}

/** Whether `absFile` gets an English module on the docs site. */
export function hasTwin(absFile) {
  return groupFor(absFile)?.twin === true
}

export function dictPathFor(absFile) {
  const g = groupFor(absFile)
  if (!g || g.dict === null) return null
  const base = path.basename(absFile).replace(/\.[jt]sx?$/, '.json')
  return path.join(DICT_ROOT, g.dict, base)
}

/** Inverse of `dictPathFor`: the source file a dictionary belongs to. */
export function sourceForDict(dictFile) {
  const rel = path.relative(DICT_ROOT, dictFile).split(path.sep).join('/')
  const folder = rel.includes('/') ? rel.slice(0, rel.lastIndexOf('/')) : ''
  const group = GROUPS.find((g) => g.dict === folder)
  if (!group || group.dict === null) return null
  const base = path.basename(rel, '.json')
  for (const ext of ['.tsx', '.ts']) {
    const abs = path.join(ROOT, group.dir, base + ext)
    if (fs.existsSync(abs)) return abs
  }
  return null
}

export function loadDict(absFile) {
  const p = dictPathFor(absFile)
  if (!p || !fs.existsSync(p)) return {}
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'))
  } catch (err) {
    throw new Error(`Invalid JSON in ${path.relative(ROOT, p)}: ${err.message}`)
  }
}

/** Entries with an empty value are still to be translated: they stay Chinese and count as missing. */
export function applyDict(code, dict) {
  const keys = Object.keys(dict)
    .filter((k) => k && dict[k])
    .sort((a, b) => b.length - a.length)
  let out = code
  for (const key of keys) {
    if (out.includes(key)) out = out.split(key).join(dict[key])
  }
  return out
}

/** Absolute path of the file `spec` imports, for the specifiers that have English twins. */
function resolveTwinTarget(spec, importerFile) {
  if (!TWIN_SPEC.test(spec) || TWIN_SKIP.has(spec.split('/').pop())) return null
  let base
  const reg = spec.match(/^@\/components\/(cards|blocks|ui)\/([\w-]+)$/)
  if (reg) base = path.join(ROOT, 'registry/glaze', reg[1], reg[2])
  else if (spec.startsWith('@/lib/')) base = path.join(ROOT, 'registry/glaze/lib', spec.slice(6))
  else if (spec.startsWith('@/registry/')) base = path.join(ROOT, spec.slice(2))
  else if (spec.startsWith('@/docs/examples/')) base = path.join(ROOT, 'src', spec.slice(2))
  else base = path.resolve(path.dirname(importerFile), spec)
  for (const ext of ['.tsx', '.ts']) {
    if (fs.existsSync(base + ext) && hasTwin(base + ext)) return base + ext
  }
  return null
}

/**
 * Point card / block / demo imports at their English twins, as absolute `<file>.en.tsx` paths
 * (Vite aliases run before plugins, so `@/…/x.en` specifiers would be mis-aliased). Only real
 * import / export / `import()` specifiers are touched, never import lines quoted in demo `code`.
 */
export function rewriteTwinImports(code, fileName) {
  const t = getTs()
  const sf = t.createSourceFile(fileName, code, t.ScriptTarget.Latest, true, t.ScriptKind.TSX)
  const edits = []
  const consider = (lit) => {
    if (!lit || !t.isStringLiteral(lit)) return
    const target = resolveTwinTarget(lit.text, fileName)
    if (!target) return
    const twin = target.replace(/\.(tsx?)$/, '.en.$1')
    edits.push({ start: lit.getStart(sf), end: lit.getEnd(), text: JSON.stringify(twin) })
  }
  const visit = (node) => {
    if (t.isImportDeclaration(node) || t.isExportDeclaration(node)) consider(node.moduleSpecifier)
    else if (t.isCallExpression(node) && node.expression.kind === t.SyntaxKind.ImportKeyword) {
      consider(node.arguments[0])
    }
    t.forEachChild(node, visit)
  }
  visit(sf)
  let out = code
  for (const e of edits.sort((a, b) => b.start - a.start)) out = out.slice(0, e.start) + e.text + out.slice(e.end)
  return out
}

export function translateSource(absFile, code = fs.readFileSync(absFile, 'utf8')) {
  const dict = loadDict(absFile)
  return rewriteTwinImports(applyDict(code, dict), absFile)
}

/** CJK text left in string, template and JSX text nodes (comments are ignored). */
export function findLeftovers(code, fileName = 'file.tsx', dict = {}) {
  const t = getTs()
  const sf = t.createSourceFile(fileName, code, t.ScriptTarget.Latest, true, t.ScriptKind.TSX)
  const kept = Object.values(dict).filter((v) => typeof v === 'string' && CJK.test(v))
  const leftovers = []
  const visit = (node) => {
    const k = node.kind
    const isText =
      k === t.SyntaxKind.StringLiteral ||
      k === t.SyntaxKind.NoSubstitutionTemplateLiteral ||
      k === t.SyntaxKind.TemplateHead ||
      k === t.SyntaxKind.TemplateMiddle ||
      k === t.SyntaxKind.TemplateTail ||
      k === t.SyntaxKind.JsxText
    if (isText) {
      const raw = node.getText(sf)
      if (CJK.test(raw)) {
        const startLine = sf.getLineAndCharacterOfPosition(node.getStart(sf)).line
        raw.split('\n').forEach((lineText, i) => {
          for (const m of lineText.matchAll(CJK_RUN)) {
            if (kept.some((v) => v.includes(m[0]))) continue
            leftovers.push({ line: startLine + i + 1, run: m[0], context: lineText.trim() })
          }
        })
      }
    }
    t.forEachChild(node, visit)
  }
  visit(sf)
  const syntaxErrors = (sf.parseDiagnostics ?? []).map((d) => {
    const { line } = sf.getLineAndCharacterOfPosition(d.start ?? 0)
    return { line: line + 1, message: t.flattenDiagnosticMessageText(d.messageText, '\n') }
  })
  return { leftovers, syntaxErrors }
}

/**
 * English text of a registry source file, as it is published: the dictionary applied, imports
 * untouched. `leftovers` lists Chinese still in strings or JSX text (regular expressions and
 * dictionary values that keep Chinese on purpose, such as language names, do not count).
 */
export function englishSource(absFile, code = fs.readFileSync(absFile, 'utf8')) {
  const dict = loadDict(absFile)
  const translated = applyDict(code, dict)
  return { code: translated, ...findLeftovers(translated, absFile, dict) }
}

export function reportFile(absFile) {
  const src = fs.readFileSync(absFile, 'utf8')
  const dict = loadDict(absFile)
  const translated = applyDict(src, dict)
  const { leftovers, syntaxErrors } = findLeftovers(translated, absFile, dict)
  const unusedKeys = Object.keys(dict).filter((k) => !src.includes(k))
  return { file: path.relative(ROOT, absFile), leftovers, syntaxErrors, unusedKeys }
}

export function listTranslatableFiles() {
  const files = []
  for (const g of GROUPS) {
    if (g.dict === null) continue
    const dir = path.join(ROOT, g.dir)
    for (const name of fs.readdirSync(dir)) {
      if (!/\.tsx?$/.test(name)) continue
      const abs = path.join(dir, name)
      if (!fs.statSync(abs).isFile()) continue
      const src = fs.readFileSync(abs, 'utf8')
      if (CJK.test(src) || fs.existsSync(dictPathFor(abs))) files.push(abs)
    }
  }
  return files
}

/* ---------------------------------------------------------------------------------------------
 * Vite plugin
 * ------------------------------------------------------------------------------------------- */

const EN_FILE = /\.en\.(tsx?)$/

export function glazeExamplesEn() {
  let root = ROOT
  return {
    name: 'glaze-examples-en',
    enforce: 'pre',
    configResolved(config) {
      root = config.root
    },
    async resolveId(source, importer, options) {
      const [bare, query = ''] = source.split('?')
      if (bare.endsWith('.en')) {
        const resolved = await this.resolve(bare.slice(0, -3), importer, { ...options, skipSelf: true })
        if (!resolved || !hasTwin(resolved.id.split('?')[0])) return null
        return resolved.id.split('?')[0].replace(/\.(tsx?)$/, '.en.$1') + (query ? `?${query}` : '')
      }
      if (EN_FILE.test(bare)) {
        // Browser requests in dev arrive as root-relative or /@fs/ URLs.
        let abs = bare.startsWith('/@fs/') ? bare.slice(4) : bare
        if (!fs.existsSync(abs.replace(EN_FILE, '.$1'))) abs = path.join(root, abs)
        if (fs.existsSync(abs.replace(EN_FILE, '.$1'))) return abs + (query ? `?${query}` : '')
      }
      return null
    },
    load(id) {
      const bare = id.split('?')[0]
      if (!EN_FILE.test(bare)) return null
      const original = bare.replace(EN_FILE, '.$1')
      if (!fs.existsSync(original) || !hasTwin(original)) return null
      this.addWatchFile(original)
      const dictPath = dictPathFor(original)
      if (dictPath && fs.existsSync(dictPath)) this.addWatchFile(dictPath)
      return translateSource(original)
    },
    // Editing a source file or its dictionary invalidates the source's English twin
    // (in every environment: the client and the SSR module graphs are separate).
    hotUpdate({ file, modules }) {
      const source = file.startsWith(DICT_ROOT) ? sourceForDict(file) : hasTwin(file) ? file : null
      if (!source) return
      const twin = this.environment.moduleGraph.getModuleById(source.replace(/\.(tsx?)$/, '.en.$1'))
      if (!twin) return
      return [...modules, twin]
    },
  }
}

/* ---------------------------------------------------------------------------------------------
 * CLI
 * ------------------------------------------------------------------------------------------- */

function resolveTargets(args) {
  if (!args.length) return listTranslatableFiles()
  return args.flatMap((arg) => {
    const abs = path.resolve(ROOT, arg)
    if (fs.statSync(abs).isDirectory()) {
      return listTranslatableFiles().filter((f) => f.startsWith(abs + path.sep))
    }
    return [abs]
  })
}

/**
 * Prop descriptions come from the (English) source JSDoc; the zh docs pages show the Chinese
 * from scripts/i18n/api-zh.json (English text → Chinese). List component props missing one.
 */
function checkApiZh() {
  const apiFile = path.join(ROOT, 'src/docs/generated/components-api.json')
  const zh = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/i18n/api-zh.json'), 'utf8'))
  const missing = new Set()
  for (const comp of Object.values(JSON.parse(fs.readFileSync(apiFile, 'utf8')))) {
    for (const sec of comp.api.sections) {
      for (const p of sec.props) if (p.description && !zh[p.description]) missing.add(p.description)
    }
  }
  if (missing.size) {
    console.log(`\nscripts/i18n/api-zh.json: ${missing.size} prop descriptions without Chinese`)
    for (const d of missing) console.log(`  ${JSON.stringify(d)}`)
  }
  console.log(`${missing.size} prop descriptions without Chinese`)
  return missing.size
}

/** Dictionaries left behind when their source file was deleted or renamed. */
function checkOrphanDicts() {
  const orphans = fs
    .readdirSync(DICT_ROOT, { recursive: true })
    .filter((name) => name.endsWith('.json') && !sourceForDict(path.join(DICT_ROOT, name)))
  if (orphans.length) {
    console.log('\nDictionaries without a source file (delete them, or rename them with the source):')
    for (const name of orphans) console.log(`  scripts/i18n/examples-en/${name.split(path.sep).join('/')}`)
  }
  console.log(`${orphans.length} dictionaries without a source file`)
  return orphans.length
}

function main() {
  const [cmd = 'report', ...args] = process.argv.slice(2)
  if (cmd === 'todo') {
    const abs = path.resolve(ROOT, args[0])
    const { leftovers } = reportFile(abs)
    const dict = loadDict(abs)
    for (const { run } of leftovers) if (!(run in dict)) dict[run] = ''
    process.stdout.write(`${JSON.stringify(dict, null, 2)}\n`)
    return
  }
  if (cmd === 'report' || cmd === 'check') {
    let missing = 0
    let broken = 0
    for (const abs of resolveTargets(args)) {
      const r = reportFile(abs)
      missing += r.leftovers.length
      broken += r.syntaxErrors.length
      if (!r.leftovers.length && !r.syntaxErrors.length && !r.unusedKeys.length) continue
      if (cmd === 'check' && !r.leftovers.length && !r.syntaxErrors.length) continue
      console.log(`\n${r.file}: ${r.leftovers.length} untranslated, ${r.syntaxErrors.length} syntax errors`)
      for (const e of r.syntaxErrors) console.log(`  ✗ L${e.line} ${e.message}`)
      if (cmd === 'report') {
        for (const l of r.leftovers) console.log(`  L${l.line} ${JSON.stringify(l.run)}  ← ${l.context.slice(0, 120)}`)
        for (const k of r.unusedKeys) console.log(`  unused key ${JSON.stringify(k)}`)
      }
    }
    console.log(`\n${missing} untranslated runs, ${broken} syntax errors`)
    const apiMissing = cmd === 'check' ? checkApiZh() : 0
    const orphans = cmd === 'check' ? checkOrphanDicts() : 0
    if (cmd === 'check' && (missing || broken || apiMissing || orphans)) process.exit(1)
    return
  }
  console.error(`Unknown command: ${cmd}`)
  process.exit(1)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()
