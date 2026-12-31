import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import {
  SITE_META,
  COMPONENT_CATEGORIES,
  COMPONENTS_CATALOG,
  CARD_DOMAIN_CATEGORIES,
  CARDS_CATALOG_RAW,
  BLOCK_CATEGORIES,
  BLOCKS_CATALOG,
  PAGE_CATEGORIES,
  PAGES_CATALOG,
  COMPONENT_GUIDANCE,
  SELECTION_GROUPS,
  RUNTIME_CONTRACTS,
  COMPONENTS_EN,
  CARDS_EN,
  BLOCKS_EN,
  PAGES_EN,
  COMPONENT_GUIDANCE_EN,
  SELECTION_GROUPS_EN,
  RUNTIME_CONTRACTS_EN,
} from './catalog/load.mjs'
import { baseUiUrl, resolveInherits } from './build/upstream.mjs'
import { readCardExample, readDemoExamples } from './build/examples.mjs'
import {
  demoPhotoNote,
  inheritLink,
  rulesTable,
  renderAgentRules,
  renderApi,
  renderBlockDoc,
  renderCardDoc,
  renderCheckScript,
  renderPageDoc,
  renderRulesDoc,
  renderSkill,
  sizeList,
  SKILL_SEARCH_SCRIPT,
} from './build/agent-docs.mjs'
import { writeLoaders } from './build/loaders.mjs'
import { findStaleCounts, syncCounts, syncRegions, TS_MARKERS } from './build/sync-docs.mjs'
import { englishSource } from './i18n/examples-en.mjs'
import { PHOSPHOR_NON_ICONS, RULES } from './rules/rules.mjs'

const require = createRequire(import.meta.url)
const ts = require('../node_modules/typescript')
const SHADCN_ALIASES = require('./catalog/shadcn-aliases.json')

// Everything AI agents read (registry.json, public/r/*.json, llms*) is English. Chinese copy only
// feeds the docs site; English comes from scripts/i18n/*.mjs and the (English) source comments.
const CJK = /[\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]/
function en(value, where) {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`Missing English text for ${where}`)
  if (CJK.test(value)) throw new Error(`English text for ${where} contains Chinese: ${value}`)
  return value
}
const enList = (list, where) => list.map((v, i) => en(v, `${where}[${i}]`))

const ROOT = path.resolve(new URL('..', import.meta.url).pathname)
const REG_ROOT = path.join(ROOT, 'registry/glaze')
const PUBLIC_R_DIR = path.join(ROOT, 'public/r')
const PUBLIC_LLMS_DIR = path.join(ROOT, 'public/llms')
const SKILL_REFS_DIR = path.join(ROOT, 'skills/glaze-ui/references')
const GENERATED_DIR = path.join(ROOT, 'src/docs/generated')

// Chinese prop descriptions for the zh docs pages, keyed by the English JSDoc text.
const API_ZH_PATH = path.join(ROOT, 'scripts/i18n/api-zh.json')
const API_ZH = fs.existsSync(API_ZH_PATH) ? JSON.parse(fs.readFileSync(API_ZH_PATH, 'utf8')) : {}
const withZh = (prop) => (prop.description && API_ZH[prop.description] ? { ...prop, descriptionZh: API_ZH[prop.description] } : prop)

const REGISTRY_HOMEPAGE = SITE_META.homepage.replace(/\/$/, '')
const REGISTRY_BASE_URL = SITE_META.registryBaseUrl.replace(/\/$/, '')

// What the registry ships. `en` (the default): each source file with its dictionary from
// scripts/i18n/examples-en applied, so default copy and sample data are English like every other
// AI-facing output. `zh-CN`: the source files as written.
const REGISTRY_LANGUAGE = SITE_META.registryLanguage ?? 'en'
const untranslated = []
const publishedCache = new Map()

/** Text of a registry source file as it is published (and as its API is read). */
function publishedSource(absPath) {
  if (!publishedCache.has(absPath)) {
    const raw = fs.readFileSync(absPath, 'utf8')
    let code = raw
    if (REGISTRY_LANGUAGE === 'en' && /\.tsx?$/.test(absPath)) {
      const result = englishSource(absPath, raw)
      const rel = path.relative(ROOT, absPath)
      code = result.code
      for (const l of result.leftovers) untranslated.push(`${rel}:${l.line}  ${l.run}`)
      for (const e of result.syntaxErrors) untranslated.push(`${rel}:${e.line}  syntax error after translation: ${e.message}`)
    }
    // shadcn installs the library without the docs site's public directory.
    if (absPath === path.join(REG_ROOT, 'lib/scenes.ts')) {
      code = code.replace(/(['"])(\/photos\/[\w-]+\.webp)\1/g, (_, quote, src) => {
        if (!fs.existsSync(path.join(ROOT, 'public', src))) throw new Error(`Missing demo photo: ${src}`)
        return `${quote}${REGISTRY_BASE_URL}${src}${quote}`
      })
    }
    publishedCache.set(absPath, code)
  }
  return publishedCache.get(absPath)
}

function toKebab(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()
}

function depRef(name) {
  return `${SITE_META.registryNamespace}/${name}`
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true })
}

function cleanDir(dir) {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true })
  }
  fs.mkdirSync(dir, { recursive: true })
}

// External npm package resolver from import specifier
function resolveNpmPkg(spec) {
  if (spec === 'react' || spec === 'react-dom' || spec.startsWith('react/')) return null
  if (spec.startsWith('@/') || spec.startsWith('./') || spec.startsWith('../')) return null
  if (spec.startsWith('@')) {
    const [scope, pkg] = spec.split('/')
    return `${scope}/${pkg}`
  }
  return spec.split('/')[0]
}

// Parse imports to determine npm dependencies & registryDependencies
function analyzeFileDependencies(code, selfName) {
  const sf = ts.createSourceFile(`${selfName}.tsx`, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const npmDeps = new Set()
  const regDeps = new Set()

  for (const stmt of sf.statements) {
    if (!ts.isImportDeclaration(stmt) && !ts.isExportDeclaration(stmt)) continue
    if (!stmt.moduleSpecifier || !ts.isStringLiteral(stmt.moduleSpecifier)) continue
    const spec = stmt.moduleSpecifier.text

    const npmPkg = resolveNpmPkg(spec)
    if (npmPkg) {
      npmDeps.add(npmPkg)
      continue
    }

    if (spec === '@/lib/tokens') {
      regDeps.add(depRef('tokens'))
    } else if (spec === '@/lib/motion') {
      regDeps.add(depRef('motion'))
    } else if (spec === '@/lib/theme') {
      regDeps.add(depRef('theme'))
    } else if (spec === '@/lib/topology') {
      regDeps.add(depRef('topology'))
    } else if (spec === '@/lib/social') {
      regDeps.add(depRef('social'))
    } else if (spec === '@/lib/social-icons') {
      regDeps.add(depRef('social-icons'))
    } else if (spec === '@/lib/finance') {
      regDeps.add(depRef('finance'))
    } else if (spec === '@/lib/color') {
      regDeps.add(depRef('color'))
    } else if (spec === '@/lib/code-image') {
      regDeps.add(depRef('code-image'))
    } else if (spec === '@/lib/scenes') {
      regDeps.add(depRef('scenes'))
    } else if (spec === '@/lib/controllable') {
      regDeps.add(depRef('controllable'))
    } else if (spec === '@/lib/formatted-input') {
      regDeps.add(depRef('formatted-input'))
    } else if (spec === '@/lib/date-picker-root') {
      regDeps.add(depRef('date-picker-root'))
    } else if (spec === '@/lib/date-picker-grid') {
      regDeps.add(depRef('date-picker-grid'))
    } else if (spec.startsWith('@/components/ui/')) {
      const target = spec.replace('@/components/ui/', '')
      if (target !== selfName) regDeps.add(depRef(target))
    } else if (spec.startsWith('@/components/cards/')) {
      const target = spec.replace('@/components/cards/', '')
      if (target !== selfName) regDeps.add(depRef(target))
    } else if (spec.startsWith('@/components/blocks/')) {
      const target = spec.replace('@/components/blocks/', '')
      if (target !== selfName) regDeps.add(depRef(target))
    }
  }

  // Detect glaze.css utility classes that require @glaze/style
  if (
    /glaze-(grid|size-|accent-|popup|dialog-|drawer-|floating-panel|toast-|focus|topology|on-dark|elevated|glass-)|animate-glaze-|font-glaze-|-glaze-[a-z]|var\(--glaze-|rounded-(tile|overlay|inner|control|thumb|item|icon)|text-2xs/.test(
      code,
    )
  ) {
    regDeps.add(depRef('style'))
  }

  // `.typeset` classes come from a separate stylesheet
  if (/\btypeset typeset-/.test(code)) regDeps.add(depRef('typeset'))

  return {
    dependencies: [...npmDeps].sort(),
    registryDependencies: [...regDeps].sort(),
  }
}

// Extract JSDoc comment text from a TS AST node
function getJsDoc(node, sourceText) {
  const ranges = ts.getLeadingCommentRanges(sourceText, node.pos) || []
  for (let i = ranges.length - 1; i >= 0; i--) {
    const raw = sourceText.slice(ranges[i].pos, ranges[i].end)
    if (raw.startsWith('/**')) {
      return raw
        .replace(/^\/\*\*/, '')
        .replace(/\*\/$/, '')
        .split('\n')
        .map((line) => line.replace(/^\s*\*\s?/, '').trim())
        .filter(Boolean)
        .join(' ')
    }
  }
  return ''
}

// Extract default values from function parameter object destructuring
function extractDefaultsFromFn(fnNode, sf) {
  const defaults = new Map()
  if (!fnNode?.parameters?.length) return defaults
  const firstParam = fnNode.parameters[0]
  if (firstParam && ts.isObjectBindingPattern(firstParam.name)) {
    for (const el of firstParam.name.elements) {
      if (el.initializer && ts.isIdentifier(el.name)) {
        const key = el.propertyName && ts.isIdentifier(el.propertyName) ? el.propertyName.text : el.name.text
        defaults.set(key, el.initializer.getText(sf).trim())
      }
    }
  }
  return defaults
}

// File behind an `@/components/ui/*` or `@/lib/*` import
function resolveRegistryFile(spec) {
  const match = spec.match(/^@\/(?:components\/)?(ui|lib)\/([\w-]+)$/)
  if (!match) return null
  const base = path.join(ROOT, 'registry/glaze', match[1], match[2])
  return [`${base}.tsx`, `${base}.ts`].find((file) => fs.existsSync(file)) ?? null
}

const apiInfoCache = new Map()

// Parse TypeScript AST of a component/block file to extract Base UI-style Props API
function extractApiInfo(filePath) {
  return readApiInfo(filePath).api
}

function readApiInfo(filePath) {
  if (!apiInfoCache.has(filePath)) apiInfoCache.set(filePath, parseApiInfo(filePath))
  return apiInfoCache.get(filePath)
}

function parseApiInfo(filePath) {
  const code = publishedSource(filePath)
  const sf = ts.createSourceFile(path.basename(filePath), code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)

  const interfaces = new Map() // name -> { extends, props: [{name, type, optional, defaultValue, description}] }
  const typeIntersections = new Map() // aliasName -> string[] of referenced type names
  const typeAliases = []
  const componentDefaults = new Map() // componentName -> Map<prop, defaultStr>
  const componentPropsMap = new Map() // componentName -> interfaceName | inlineProps[]
  const componentExtendsMap = new Map() // componentName -> extends text for non-local prop types
  const exportedComponents = []
  const importedFrom = new Map() // local name -> { file, name } for `@/lib/*` imports
  const reExports = new Map() // exported name -> { file, name } for `export { A as B } from '@/…'`

  for (const stmt of sf.statements) {
    if (!ts.isImportDeclaration(stmt)) continue
    const bindings = stmt.importClause?.namedBindings
    if (!stmt.moduleSpecifier.text.startsWith('@/lib/') || !bindings || !ts.isNamedImports(bindings)) continue
    const file = resolveRegistryFile(stmt.moduleSpecifier.text)
    if (!file) continue
    for (const el of bindings.elements) {
      importedFrom.set(el.name.text, { file, name: (el.propertyName ?? el.name).text })
    }
  }

  // Props an interface takes over from one that isn't in this file are listed with its own:
  // `extends X` and `extends Omit<X, 'a' | 'b'>`, where X lives in `@/lib/*` (or next to X there)
  function inheritProps(typeNode, isLib) {
    let name = typeNode.expression ? typeNode.expression.getText(sf) : typeNode.typeName.getText(sf)
    let omitted = []
    if (name === 'Omit' && typeNode.typeArguments?.[0] && ts.isTypeReferenceNode(typeNode.typeArguments[0])) {
      name = typeNode.typeArguments[0].typeName.getText(sf)
      omitted = [...typeNode.typeArguments[1].getText(sf).matchAll(/'([^']+)'/g)].map((m) => m[1])
    }
    const target = importedFrom.get(name)
    const source = target
      ? readApiInfo(target.file).interfaces.get(target.name)
      : isLib && interfaces.get(name)
    if (!source) return null
    return {
      extends: source.extends,
      inherits: () => source.inherits ?? [],
      props: source.props.filter((p) => !omitted.includes(p.name)),
    }
  }
  const isLibFile = filePath.includes(`${path.sep}lib${path.sep}`)

  // Where each `extends` comes from: every import, every name declared here, generic parameters
  const allImports = new Map() // local name -> { spec, name }
  const localNames = new Set()
  const typeParams = new Set()
  for (const stmt of sf.statements) {
    if (ts.isImportDeclaration(stmt) && stmt.importClause) {
      const spec = stmt.moduleSpecifier.text
      const clause = stmt.importClause
      if (clause.name) allImports.set(clause.name.text, { spec, name: 'default' })
      if (clause.namedBindings && ts.isNamespaceImport(clause.namedBindings)) {
        allImports.set(clause.namedBindings.name.text, { spec, name: '*' })
      } else if (clause.namedBindings) {
        for (const el of clause.namedBindings.elements) {
          allImports.set(el.name.text, { spec, name: (el.propertyName ?? el.name).text })
        }
      }
      continue
    }
    if ((ts.isInterfaceDeclaration(stmt) || ts.isTypeAliasDeclaration(stmt) || ts.isFunctionDeclaration(stmt)) && stmt.name) {
      localNames.add(stmt.name.text)
      for (const tp of stmt.typeParameters ?? []) typeParams.add(tp.name.text)
    } else if (ts.isVariableStatement(stmt)) {
      for (const decl of stmt.declarationList.declarations) if (ts.isIdentifier(decl.name)) localNames.add(decl.name.text)
    }
  }
  const relFile = path.relative(ROOT, filePath)
  const inheritsOf = (text) =>
    resolveInherits(text, { imports: allImports, locals: localNames, typeParams, where: relFile })

  // Pass 1: collect interfaces, type aliases, and component functions/forwardRefs
  for (const stmt of sf.statements) {
    const isExported = stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)

    if (ts.isInterfaceDeclaration(stmt)) {
      const extendsParts = []
      const inheritsParts = []
      const inherited = []
      for (const type of (stmt.heritageClauses ?? []).flatMap((h) => [...h.types])) {
        const base = inheritProps(type, isLibFile)
        if (base) {
          inherited.push(...base.props)
          if (base.extends) extendsParts.push(base.extends)
          inheritsParts.push(base.inherits)
        } else {
          extendsParts.push(type.getText(sf))
          inheritsParts.push(type.getText(sf))
        }
      }
      const ext = extendsParts.join(', ')
      const props = []
      for (const member of stmt.members) {
        if (ts.isPropertySignature(member) && member.name) {
          const name = member.name.getText(sf).replace(/^['"]|['"]$/g, '')
          const type = member.type ? member.type.getText(sf).replace(/\s+/g, ' ').trim() : 'unknown'
          props.push({
            name,
            type,
            required: !member.questionToken,
            defaultValue: null,
            description: getJsDoc(member, code),
          })
        }
      }
      const own = new Set(props.map((p) => p.name))
      props.push(...inherited.filter((p) => !own.has(p.name)))
      // Links are resolved on first use: only interfaces that end up as props need them
      const iface = { name: stmt.name.text, extends: ext, props }
      let resolved
      Object.defineProperty(iface, 'inherits', {
        enumerable: false,
        get: () => (resolved ??= inheritsParts.flatMap((part) => (typeof part === 'string' ? inheritsOf(part) : part()))),
      })
      interfaces.set(stmt.name.text, iface)
    } else if (isExported && ts.isTypeAliasDeclaration(stmt)) {
      typeAliases.push({
        name: stmt.name.text,
        definition: stmt.type.getText(sf).replace(/\s+/g, ' ').trim(),
        description: getJsDoc(stmt, code),
      })
      if (ts.isIntersectionTypeNode(stmt.type)) {
        const refNames = stmt.type.types
          .filter((t) => ts.isTypeReferenceNode(t))
          .map((t) => t.typeName.getText(sf))
        if (refNames.length > 0) {
          typeIntersections.set(stmt.name.text, refNames)
        }
      }
    } else if (isExported && ts.isFunctionDeclaration(stmt) && stmt.name) {
      const compName = stmt.name.text
      exportedComponents.push(compName)
      componentDefaults.set(compName, extractDefaultsFromFn(stmt, sf))
      const firstParam = stmt.parameters[0]
      if (isLibFile && firstParam?.type && ts.isIntersectionTypeNode(firstParam.type)) {
        // Interfaces of a shared root keep its defaults, for the components that extend them
        for (const t of firstParam.type.types) {
          const iface = ts.isTypeReferenceNode(t) && interfaces.get(t.typeName.getText(sf))
          if (!iface) continue
          for (const p of iface.props) p.defaultValue ??= componentDefaults.get(compName).get(p.name) ?? null
        }
      }
      if (firstParam?.type) {
        const readMembers = (literal) => {
          const inlineProps = []
          for (const member of literal.members) {
            if (ts.isPropertySignature(member) && member.name) {
              inlineProps.push({
                name: member.name.getText(sf).replace(/^['"]|['"]$/g, ''),
                type: member.type ? member.type.getText(sf).replace(/\s+/g, ' ').trim() : 'unknown',
                required: !member.questionToken,
                defaultValue: null,
                description: getJsDoc(member, code),
              })
            }
          }
          return inlineProps
        }
        const typeText = (node) => node.getText(sf).replace(/\s+/g, ' ').trim()
        if (ts.isTypeReferenceNode(firstParam.type)) {
          const refName = firstParam.type.typeName.getText(sf)
          componentPropsMap.set(compName, refName)
          // `React.ComponentProps<typeof Base.Popup>` and other non-local types: list them as Extends
          if (firstParam.type.typeArguments?.length) {
            componentExtendsMap.set(compName, typeText(firstParam.type))
          }
        } else if (ts.isTypeLiteralNode(firstParam.type)) {
          componentPropsMap.set(compName, readMembers(firstParam.type))
        } else if (ts.isIntersectionTypeNode(firstParam.type)) {
          const inlineProps = []
          const ext = []
          for (const t of firstParam.type.types) {
            if (ts.isTypeLiteralNode(t)) inlineProps.push(...readMembers(t))
            else ext.push(typeText(t))
          }
          componentPropsMap.set(compName, inlineProps)
          if (ext.length) componentExtendsMap.set(compName, ext.join(', '))
        }
      }
    } else if (isExported && ts.isVariableStatement(stmt)) {
      for (const decl of stmt.declarationList.declarations) {
        if (!ts.isIdentifier(decl.name)) continue
        const compName = decl.name.text
        if (/^[A-Z]/.test(compName) || compName.startsWith('use')) {
          exportedComponents.push(compName)
        }
        // Check React.forwardRef<Ref, Props>(function Name(props, ref) {})
        if (decl.initializer && ts.isCallExpression(decl.initializer)) {
          const exprText = decl.initializer.expression.getText(sf)
          if (exprText.includes('forwardRef')) {
            const typeArgs = decl.initializer.typeArguments
            if (typeArgs && typeArgs.length >= 2) {
              const pArg = typeArgs[1]
              if (ts.isTypeReferenceNode(pArg)) {
                componentPropsMap.set(compName, pArg.typeName.getText(sf))
              }
            }
            const innerFn = decl.initializer.arguments[0]
            if (innerFn && (ts.isFunctionExpression(innerFn) || ts.isArrowFunction(innerFn))) {
              componentDefaults.set(compName, extractDefaultsFromFn(innerFn, sf))
            }
          }
        }
      }
    } else if (ts.isExportDeclaration(stmt) && !stmt.isTypeOnly && stmt.exportClause && ts.isNamedExports(stmt.exportClause)) {
      const file = stmt.moduleSpecifier && resolveRegistryFile(stmt.moduleSpecifier.text)
      for (const el of stmt.exportClause.elements) {
        if (el.isTypeOnly) continue
        exportedComponents.push(el.name.text)
        if (file) reExports.set(el.name.text, { file, name: (el.propertyName ?? el.name).text })
      }
    }
  }

  // Merge defaults into interfaces / inline props per exported component
  const sections = []
  const consumedInterfaces = new Set()

  for (const compName of exportedComponents) {
    const reExport = reExports.get(compName)
    const source = reExport && readApiInfo(reExport.file).api.sections.find((s) => s.name === reExport.name)
    if (source) {
      sections.push({ ...source, name: compName, props: source.props.map((p) => ({ ...p })) })
      continue
    }

    const defaults = componentDefaults.get(compName) || new Map()
    const mapped = componentPropsMap.get(compName)
    let props = []
    let extendsText = ''
    let inherits = []

    if (typeof mapped === 'string' && interfaces.has(mapped)) {
      consumedInterfaces.add(mapped)
      const iface = interfaces.get(mapped)
      extendsText = iface.extends
      inherits = iface.inherits
      props = iface.props.map((p) => ({
        ...p,
        defaultValue: defaults.get(p.name) ?? p.defaultValue,
      }))
    } else if (typeof mapped === 'string' && typeIntersections.has(mapped)) {
      const refNames = typeIntersections.get(mapped)
      const extParts = []
      const mergedProps = []
      for (const refName of refNames) {
        if (interfaces.has(refName)) {
          consumedInterfaces.add(refName)
          const iface = interfaces.get(refName)
          if (iface.extends) extParts.push(iface.extends)
          inherits.push(...iface.inherits)
          for (const p of iface.props) {
            mergedProps.push({
              ...p,
              defaultValue: defaults.get(p.name) ?? p.defaultValue,
            })
          }
        } else {
          extParts.push(refName)
          inherits.push(...inheritsOf(refName))
        }
      }
      extendsText = extParts.join(', ')
      props = mergedProps
    } else if (Array.isArray(mapped)) {
      props = mapped.map((p) => ({
        ...p,
        defaultValue: defaults.get(p.name) ?? p.defaultValue,
      }))
    } else if (interfaces.has(`${compName}Props`)) {
      consumedInterfaces.add(`${compName}Props`)
      const iface = interfaces.get(`${compName}Props`)
      extendsText = iface.extends
      inherits = iface.inherits
      props = iface.props.map((p) => ({
        ...p,
        defaultValue: defaults.get(p.name) ?? p.defaultValue,
      }))
    }

    if (!extendsText && componentExtendsMap.has(compName)) {
      extendsText = componentExtendsMap.get(compName)
      inherits = inheritsOf(extendsText)
    }

    // One entry per target, in source order
    const seenLinks = new Set()
    inherits = inherits.filter((link) => {
      const key = `${link.kind}:${link.label}:${link.url ?? link.slug ?? ''}`
      return seenLinks.has(key) ? false : seenLinks.add(key)
    })

    sections.push({
      name: compName,
      extends: extendsText,
      inherits,
      props,
    })
  }

  // Also include supporting exported interfaces (e.g., AiSourceEntry, ChartConfig)
  const helperInterfaces = []
  for (const [name, iface] of interfaces.entries()) {
    if (!consumedInterfaces.has(name) && !name.endsWith('Props')) {
      helperInterfaces.push(iface)
    }
  }

  return {
    api: { exportedComponents, sections, helperInterfaces, typeAliases },
    interfaces,
  }
}

// Parse `--glaze-*` declarations of a top-level rule block in glaze.css
function parseCssVarBlock(css, selectorPattern) {
  const vars = {}
  const re = new RegExp(`(?:^|\\n)${selectorPattern}\\s*\\{([^}]*)\\}`, 'g')
  let match
  while ((match = re.exec(css))) {
    for (const decl of match[1].matchAll(/--(glaze-[\w-]+)\s*:\s*([^;]+);/g)) {
      vars[decl[1]] = decl[2].trim()
    }
  }
  return vars
}

// Build Tailwind v4 cssVars + css payload for @glaze/style
// Light / dark color variables are read from glaze.css (single source of truth).
function buildStylePayload(glazeCss) {
  const light = {
    ...parseCssVarBlock(glazeCss, ':root,\\n\\.light,\\n\\.glaze-on-dark'),
    ...parseCssVarBlock(glazeCss, ':root,\\n\\.light'),
  }
  const dark = parseCssVarBlock(glazeCss, '\\.dark')
  if (!light['glaze-canvas'] || !dark['glaze-canvas']) {
    throw new Error('build-registry: failed to parse light/dark variables from glaze.css')
  }
  const missing = Object.keys(light).filter(
    (k) => /^glaze-(canvas|n\d+|e\d+|[a-z]+-\d+|inverse|on-inverse|on-accent|raised|track|rail|hairline|scrim|ink|[a-z]+-dark)/.test(k) && !(k in dark),
  )
  if (missing.length) {
    throw new Error(`build-registry: dark theme is missing variables: ${missing.join(', ')}`)
  }

  const themeColors = Object.fromEntries(
    Object.keys(light)
      .filter((k) => !/^glaze-(dur|ease|shadow|glass|e\d|hairline-mix)/.test(k))
      .map((k) => [`color-${k}`, `var(--${k})`]),
  )

  return {
    cssVars: {
      theme: {
        'font-display':
          '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei UI", "Noto Sans CJK SC", system-ui, sans-serif',
        'font-sans':
          '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei UI", "Noto Sans CJK SC", system-ui, sans-serif',
        'font-mono':
          '"IBM Plex Mono", ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, "PingFang SC", "Microsoft YaHei UI", monospace',
        'radius-tile': '24px',
        'radius-overlay': '20px',
        'radius-inner': '14px',
        'radius-control': '10px',
        'radius-thumb': '6px',
        'radius-item': '8px',
        'radius-icon': '8px',
        'text-2xs': '0.6875rem',
        'text-2xs--line-height': 'calc(16 / 11)',
        'text-xs--line-height': 'calc(18 / 12)',
        'text-sm--line-height': 'calc(22 / 14)',
        ...themeColors,
        'shadow-glaze-subtle': 'var(--glaze-shadow-subtle)',
        'shadow-glaze-knob': 'var(--glaze-shadow-knob)',
        'shadow-glaze-overlay': 'var(--glaze-shadow-overlay)',
        'shadow-glaze-modal': 'var(--glaze-shadow-modal)',
      },
      light,
      dark,
    },
    css: {
      '.glaze-grid': {
        display: 'grid',
        'grid-template-columns': 'repeat(4, minmax(0, 1fr))',
        'grid-auto-rows': 'auto',
        'grid-auto-flow': 'row dense',
        gap: '16px',
      },
      '.glaze-size-s': { 'grid-column': 'span 1', 'grid-row': 'span 1', 'min-height': '200px' },
      '.glaze-size-w': { 'grid-column': 'span 2', 'grid-row': 'span 1', 'min-height': '200px' },
      '.glaze-size-t': { 'grid-column': 'span 1', 'grid-row': 'span 2', 'min-height': '416px' },
      '.glaze-size-l': { 'grid-column': 'span 2', 'grid-row': 'span 2', 'min-height': '416px' },
      '.glaze-size-f': { 'grid-column': '1 / -1', 'grid-row': 'auto' },
      '.font-glaze-display': {
        'font-family': 'var(--font-display)',
      },
      '.font-glaze-mono': {
        'font-family': 'var(--font-mono)',
      },
    },
  }
}

// ============================================================================
// MAIN BUILD
// ============================================================================
cleanDir(PUBLIC_R_DIR)
cleanDir(PUBLIC_LLMS_DIR)
for (const dir of ['components', 'cards', 'blocks', 'pages']) ensureDir(path.join(PUBLIC_LLMS_DIR, dir))
ensureDir(GENERATED_DIR)

// Which layer a registry name belongs to, for the "Built from" lists
const layerOfName = new Map([
  ...COMPONENTS_CATALOG.map((c) => [c.slug, 'ui']),
  ...CARDS_CATALOG_RAW.map(([, componentName]) => [toKebab(componentName), 'cards']),
  ...BLOCKS_CATALOG.map((b) => [b.slug, 'blocks']),
])
const depLayersOf = (registryDependencies) =>
  Object.fromEntries(
    registryDependencies
      .map((dep) => dep.replace(`${SITE_META.registryNamespace}/`, ''))
      .filter((name) => layerOfName.has(name))
      .map((name) => [name, layerOfName.get(name)]),
  )

const registryItems = [] // Full definitions for registry.json (without content)
const builtItems = [] // Full definitions for public/r/<name>.json (with content)

function addRegistryItem(itemSpec, fileContentsMap) {
  const manifestItem = {
    name: itemSpec.name,
    type: itemSpec.type,
    title: itemSpec.title,
    description: itemSpec.description,
    ...(itemSpec.dependencies?.length ? { dependencies: itemSpec.dependencies } : {}),
    ...(itemSpec.devDependencies?.length ? { devDependencies: itemSpec.devDependencies } : {}),
    ...(itemSpec.registryDependencies?.length
      ? { registryDependencies: itemSpec.registryDependencies }
      : {}),
    ...(itemSpec.categories?.length ? { categories: itemSpec.categories } : {}),
    files: itemSpec.files,
    ...(itemSpec.cssVars ? { cssVars: itemSpec.cssVars } : {}),
    ...(itemSpec.css ? { css: itemSpec.css } : {}),
  }
  registryItems.push(manifestItem)

  const builtItem = {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    ...manifestItem,
    files: itemSpec.files.map((f) => ({
      ...f,
      content: fileContentsMap.get(f.path),
    })),
  }
  builtItems.push(builtItem)
  fs.writeFileSync(
    path.join(PUBLIC_R_DIR, `${itemSpec.name}.json`),
    JSON.stringify(builtItem, null, 2) + '\n',
    'utf8',
  )
}

// 1. Core style + lib items (style, tokens, motion)
const glazeCssPath = 'registry/glaze/styles/glaze.css'
const glazeCssContent = fs.readFileSync(path.join(ROOT, glazeCssPath), 'utf8')
const stylePayload = buildStylePayload(glazeCssContent)
addRegistryItem(
  {
    name: 'style',
    type: 'registry:style',
    title: 'Glaze Design System Style',
    description:
      'Base styles: color variables (light / dark), Tailwind v4 theme, 4-column grid and popup motion.',
    dependencies: ['cn', '@phosphor-icons/react'],
    registryDependencies: [depRef('tokens'), depRef('motion')],
    categories: ['core'],
    files: [{ path: glazeCssPath, type: 'registry:file', target: 'src/styles/glaze.css' }],
    cssVars: stylePayload.cssVars,
    css: stylePayload.css,
  },
  new Map([[glazeCssPath, glazeCssContent]]),
)

const typesetCssPath = 'registry/glaze/styles/typeset.css'
const typesetCssContent = fs.readFileSync(path.join(ROOT, typesetCssPath), 'utf8')
addRegistryItem(
  {
    name: 'typeset',
    type: 'registry:item',
    title: 'Glaze Typeset',
    description:
      'Typography for Markdown, rich text and AI answers: wrap content in .typeset; presets docs / chat / reading / compact.',
    registryDependencies: [depRef('style')],
    categories: ['core'],
    files: [{ path: typesetCssPath, type: 'registry:file', target: 'src/styles/typeset.css' }],
  },
  new Map([[typesetCssPath, typesetCssContent]]),
)

const tokensPath = 'registry/glaze/lib/tokens.ts'
const tokensContent = publishedSource(path.join(ROOT, tokensPath))
addRegistryItem(
  {
    name: 'tokens',
    type: 'registry:lib',
    title: 'Glaze Design Tokens',
    description: 'Color and design tokens: 9 pastel hues × 6 shades, 4 dark card tones, neutrals, 5 status colors and chart palettes.',
    categories: ['core'],
    files: [{ path: tokensPath, type: 'registry:lib', target: 'lib/tokens.ts' }],
  },
  new Map([[tokensPath, tokensContent]]),
)

const motionPath = 'registry/glaze/lib/motion.ts'
const motionContent = publishedSource(path.join(ROOT, motionPath))
addRegistryItem(
  {
    name: 'motion',
    type: 'registry:lib',
    title: 'Glaze Motion & Surface Presets',
    description: 'Motion durations and easing curves, the PRESS_CLASS press effect and the popup trigger context.',
    dependencies: ['motion'],
    categories: ['core'],
    files: [{ path: motionPath, type: 'registry:lib', target: 'lib/motion.ts' }],
  },
  new Map([[motionPath, motionContent]]),
)

const themeLibPath = 'registry/glaze/lib/theme.ts'
const themeLibContent = publishedSource(path.join(ROOT, themeLibPath))
addRegistryItem(
  {
    name: 'theme',
    type: 'registry:lib',
    title: 'Glaze Theme Controller',
    description:
      'Light / dark / system theme control: useTheme, the THEME_INIT_SCRIPT anti-flash script and cross-tab sync.',
    registryDependencies: [depRef('style')],
    categories: ['core'],
    files: [{ path: themeLibPath, type: 'registry:lib', target: 'lib/theme.ts' }],
  },
  new Map([[themeLibPath, themeLibContent]]),
)

const topologyLibPath = 'registry/glaze/lib/topology.ts'
const topologyLibContent = publishedSource(path.join(ROOT, topologyLibPath))
addRegistryItem(
  {
    name: 'topology',
    type: 'registry:lib',
    title: 'Glaze Topology Data, ELK Layout & Trace Utils',
    description: 'Topology data model, path tracing, group collapsing, failure impact and auto layout.',
    dependencies: ['@xyflow/react', 'elkjs'],
    registryDependencies: [depRef('tokens')],
    categories: ['topology'],
    files: [{ path: topologyLibPath, type: 'registry:lib', target: 'lib/topology.ts' }],
  },
  new Map([[topologyLibPath, topologyLibContent]]),
)

const socialIconsLibPath = 'registry/glaze/lib/social-icons.ts'
const socialIconsLibContent = publishedSource(path.join(ROOT, socialIconsLibPath))
addRegistryItem(
  {
    name: 'social-icons',
    type: 'registry:lib',
    title: 'Glaze Official Simple Icons SVG Paths',
    description: 'Official icon paths and brand colors for 70 social, design, developer and media platforms (from simple-icons).',
    categories: ['social'],
    files: [{ path: socialIconsLibPath, type: 'registry:lib', target: 'lib/social-icons.ts' }],
  },
  new Map([[socialIconsLibPath, socialIconsLibContent]]),
)

const socialLibPath = 'registry/glaze/lib/social.ts'
const socialLibContent = publishedSource(path.join(ROOT, socialLibPath))
addRegistryItem(
  {
    name: 'social',
    type: 'registry:lib',
    title: 'Glaze Social Platforms Registry',
    description: 'Icons and presets for 86 social, content, open-source, design and media platforms.',
    dependencies: ['cn', '@phosphor-icons/react'],
    registryDependencies: [depRef('tokens'), depRef('social-icons')],
    categories: ['social'],
    files: [{ path: socialLibPath, type: 'registry:lib', target: 'lib/social.ts' }],
  },
  new Map([[socialLibPath, socialLibContent]]),
)

const financeLibPath = 'registry/glaze/lib/finance.ts'
const financeLibContent = publishedSource(path.join(ROOT, financeLibPath))
addRegistryItem(
  {
    name: 'finance',
    type: 'registry:lib',
    title: 'Glaze Finance & Market Helpers',
    description: 'Shared finance helpers: up/down colors, intraday series rebasing and percentage formatting.',
    registryDependencies: [depRef('tokens')],
    categories: ['finance'],
    files: [{ path: financeLibPath, type: 'registry:lib', target: 'lib/finance.ts' }],
  },
  new Map([[financeLibPath, financeLibContent]]),
)

// Small helpers behind a few components
for (const lib of [
  {
    name: 'color',
    file: 'color.ts',
    title: 'Glaze Color Helpers',
    description: 'Reads and writes hex, rgb(), hsl() and oklch() colors, and measures contrast.',
  },
  {
    name: 'code-image',
    file: 'code-image.ts',
    title: 'Glaze Code Images',
    description: 'Draws QR code and barcode modules as SVG paths, and saves them as PNG or SVG.',
  },
  {
    name: 'scenes',
    file: 'scenes.ts',
    title: 'Glaze Demo Photos',
    description: 'Curated Unsplash photos for example galleries, listings, menus, avatars, and album covers.',
  },
  {
    name: 'controllable',
    file: 'controllable.ts',
    title: 'Glaze Controllable State',
    description: 'Controlled or uncontrolled state with Base UI change event details, and ref merging.',
  },
  {
    name: 'formatted-input',
    file: 'formatted-input.tsx',
    title: 'Glaze Formatted Input',
    description: 'Input that shows grouped text while forms and Field get the clean value.',
  },
  {
    name: 'date-picker-root',
    file: 'date-picker-root.tsx',
    title: 'Glaze Date Picker Root',
    description: 'Selection, popup, and form value shared by the date, week, month, quarter, and year pickers.',
  },
  {
    name: 'date-picker-grid',
    file: 'date-picker-grid.tsx',
    title: 'Glaze Date Picker Grid',
    description: 'Calendar of months, quarters, or years behind the month, quarter, and year pickers.',
  },
]) {
  const libPath = `registry/glaze/lib/${lib.file}`
  const libContent = publishedSource(path.join(ROOT, libPath))
  addRegistryItem(
    {
      name: lib.name,
      type: 'registry:lib',
      title: lib.title,
      description: lib.description,
      ...analyzeFileDependencies(libContent, lib.name),
      categories: ['core'],
      files: [{ path: libPath, type: 'registry:lib', target: `lib/${lib.file}` }],
    },
    new Map([[libPath, libContent]]),
  )
}

// 2. All UI components
const componentCatalogBySlug = new Map(COMPONENTS_CATALOG.map((c) => [c.slug, c]))

// Validate every guidance slug and alternative reference up front
for (const [slug, g] of Object.entries(COMPONENT_GUIDANCE)) {
  if (!componentCatalogBySlug.has(slug)) {
    throw new Error(`Unknown component slug in COMPONENT_GUIDANCE: "${slug}"`)
  }
  for (const alt of g.alternatives ?? []) {
    if (!componentCatalogBySlug.has(alt.slug)) {
      throw new Error(`Unknown alternative slug "${alt.slug}" referenced by "${slug}" in COMPONENT_GUIDANCE`)
    }
  }
}
for (const group of SELECTION_GROUPS) {
  for (const item of group.items) {
    if (!componentCatalogBySlug.has(item.slug)) {
      throw new Error(`Unknown component slug "${item.slug}" in SELECTION_GROUPS ("${group.title}")`)
    }
  }
}

function resolveGuidance(slug) {
  const raw = COMPONENT_GUIDANCE[slug]
  if (!raw) return null
  const en = COMPONENT_GUIDANCE_EN[slug]
  return {
    ...(raw.whenToUse?.length
      ? {
          whenToUse: raw.whenToUse,
          ...(en?.whenToUse?.length ? { whenToUseEn: en.whenToUse } : {}),
        }
      : {}),
    ...(raw.alternatives?.length
      ? {
          alternatives: raw.alternatives.map((alt) => {
            const target = componentCatalogBySlug.get(alt.slug)
            const whenEn = en?.alternatives?.[alt.slug]
            return {
              slug: alt.slug,
              title: target.title,
              cnTitle: target.cnTitle,
              when: alt.when,
              ...(whenEn ? { whenEn } : {}),
            }
          }),
        }
      : {}),
    ...(raw.accessibility
      ? {
          accessibility: {
            ...(raw.accessibility.keys?.length
              ? {
                  keys: raw.accessibility.keys.map((kb) => {
                    const descEn = en?.accessibility?.keys?.[kb.key]
                    return {
                      ...kb,
                      ...(descEn ? { descEn } : {}),
                    }
                  }),
                }
              : {}),
            ...(raw.accessibility.reducedMotion
              ? {
                  reducedMotion: raw.accessibility.reducedMotion,
                  ...(en?.accessibility?.reducedMotion
                    ? { reducedMotionEn: en.accessibility.reducedMotion }
                    : {}),
                }
              : {}),
          },
        }
      : {}),
  }
}

const componentsApiMap = {}
const componentExamples = {}
// Full API and example per card / block / page, for their llms pages (not shipped to the docs site)
const itemDocData = { cards: {}, blocks: {}, pages: {} }

for (const meta of COMPONENTS_CATALOG) {
  const relPath = `registry/glaze/ui/${meta.slug}.tsx`
  const absPath = path.join(ROOT, relPath)
  const content = publishedSource(absPath)
  const deps = analyzeFileDependencies(content, meta.slug)
  const rawApi = extractApiInfo(absPath)
  const api = { ...rawApi, sections: rawApi.sections.map((sec) => ({ ...sec, props: sec.props.map(withZh) })) }
  const compEn = COMPONENTS_EN[meta.slug]

  addRegistryItem(
    {
      name: meta.slug,
      type: 'registry:ui',
      title: meta.title,
      description: en(compEn?.description, `COMPONENTS_EN.${meta.slug}.description`),
      dependencies: deps.dependencies,
      devDependencies: meta.devDependencies,
      registryDependencies: deps.registryDependencies,
      categories: [meta.category],
      files: [{ path: relPath, type: 'registry:ui' }],
    },
    new Map([[relPath, content]]),
  )

  // Examples: the docs site's demos, in English. Published as `<slug>-demo` so registry tools
  // that look for example items find them, and printed in the component's llms page.
  const examples = readDemoExamples(meta.slug)
  componentExamples[meta.slug] = examples
  const demoFiles = examples.map((ex, i) => ({
    path: `examples/${meta.slug}/${i === 0 ? 'usage' : ex.id}.tsx`,
    type: 'registry:component',
    target: `components/examples/${meta.slug}/${i === 0 ? 'usage' : ex.id}.tsx`,
  }))
  const demoDeps = examples.map((ex) => analyzeFileDependencies(ex.code, `${meta.slug}-demo`))
  addRegistryItem(
    {
      name: `${meta.slug}-demo`,
      type: 'registry:component',
      title: `${meta.title} examples`,
      description: `Usage examples for ${meta.title}: ${examples.map((ex) => ex.title ?? 'basic usage').join('; ')}.`,
      dependencies: [...new Set(demoDeps.flatMap((d) => d.dependencies))].sort(),
      registryDependencies: [...new Set([depRef(meta.slug), ...demoDeps.flatMap((d) => d.registryDependencies)])].sort(),
      categories: ['examples', meta.category],
      files: demoFiles,
    },
    new Map(demoFiles.map((f, i) => [f.path, `${examples[i].code}\n`])),
  )

  componentsApiMap[meta.slug] = {
    ...meta,
    ...(compEn?.description ? { descriptionEn: compEn.description } : {}),
    dataAttributes: (meta.dataAttributes ?? []).map((da) => {
      const descEn = compEn?.dataAttributes?.[da.attr]
      return descEn ? { ...da, descEn } : da
    }),
    baseUiUrl: meta.baseUiSlug ? baseUiUrl(meta.baseUiSlug) : null,
    dependencies: deps.dependencies,
    registryDependencies: deps.registryDependencies,
    guidance: resolveGuidance(meta.slug),
    api,
    sourceCode: content,
  }
}

// 3. All Cards (specialized component dimension)
const cardsApiList = []

for (const [code, componentName, cnName, slots, domain, sizes] of CARDS_CATALOG_RAW) {
  const slug = toKebab(componentName)
  const size = code[0].toLowerCase() // default size: s | w | t | l | f
  const relPath = `registry/glaze/cards/${slug}.tsx`
  const absPath = path.join(ROOT, relPath)
  if (!fs.existsSync(absPath)) {
    throw new Error(`Missing card file for ${componentName}: ${absPath}`)
  }
  const content = publishedSource(absPath)
  const deps = analyzeFileDependencies(content, slug)
  const api = extractApiInfo(absPath)
  const cardEn = CARDS_EN[componentName]
  const cardEnName = en(cardEn?.enName, `CARDS_EN.${componentName}.enName`)
  const cardEnSlots = en(cardEn?.slots, `CARDS_EN.${componentName}.slots`)

  addRegistryItem(
    {
      name: slug,
      type: 'registry:component',
      title: `${code} ${cardEnName} (${componentName})`,
      description: `${cardEnName} (${code} · size ${sizeList(sizes)}) — ${cardEnSlots}`,
      dependencies: deps.dependencies,
      registryDependencies: deps.registryDependencies,
      categories: ['cards', domain, ...sizes.map((s) => `size-${s}`)],
      files: [{ path: relPath, type: 'registry:component', target: `components/cards/${slug}.tsx` }],
    },
    new Map([[relPath, content]]),
  )

  cardsApiList.push({
    code,
    slug,
    componentName,
    cnName,
    ...(cardEn?.enName ? { enName: cardEn.enName } : {}),
    slots,
    ...(cardEn?.slots ? { slotsEn: cardEn.slots } : {}),
    size,
    sizes,
    domain,
    dependencies: deps.dependencies,
    registryDependencies: deps.registryDependencies,
    props: api.sections[0]?.props || [],
    inherits: api.sections[0]?.inherits ?? [],
    sourceCode: content,
  })
  itemDocData.cards[slug] = { api, example: readCardExample(slug), depLayers: depLayersOf(deps.registryDependencies) }
}

// 4. All Reusable Business Blocks
const blocksApiList = []

for (const block of BLOCKS_CATALOG) {
  const relPath = `registry/glaze/blocks/${block.slug}.tsx`
  const absPath = path.join(ROOT, relPath)
  if (!fs.existsSync(absPath)) {
    throw new Error(`Missing block file for ${block.slug}: ${absPath}`)
  }
  const content = publishedSource(absPath)
  const deps = analyzeFileDependencies(content, block.slug)
  const api = extractApiInfo(absPath)

  addRegistryItem(
    {
      name: block.slug,
      type: 'registry:block',
      title: `${en(block.enTitle, `BLOCKS_CATALOG.${block.slug}.enTitle`)} (${block.exportName})`,
      description: en(BLOCKS_EN[block.slug]?.description, `BLOCKS_EN.${block.slug}.description`),
      dependencies: deps.dependencies,
      registryDependencies: deps.registryDependencies,
      categories: ['blocks', block.category],
      files: [{ path: relPath, type: 'registry:block', target: `components/blocks/${block.slug}.tsx` }],
    },
    new Map([[relPath, content]]),
  )

  const blockEn = BLOCKS_EN[block.slug]
  blocksApiList.push({
    ...block,
    ...(blockEn?.description ? { descriptionEn: blockEn.description } : {}),
    ...(blockEn?.highlights ? { highlightsEn: blockEn.highlights } : {}),
    dependencies: deps.dependencies,
    registryDependencies: deps.registryDependencies,
    props: api.sections[0]?.props || [],
    inherits: api.sections[0]?.inherits ?? [],
    sourceCode: content,
  })
  itemDocData.blocks[block.slug] = { api, depLayers: depLayersOf(deps.registryDependencies) }
}

// 5. All Full Application Pages
const pagesApiList = []

// The pages index draws each page as a small wireframe; a page without one falls back to a generic grid
{
  const thumbs = fs.readFileSync(path.join(ROOT, 'src/docs/components/MiniThumb.tsx'), 'utf8')
  const missing = PAGES_CATALOG.filter((page) => !thumbs.includes(`case '${page.slug}':`)).map((page) => page.slug)
  if (missing.length) {
    throw new Error(`src/docs/components/MiniThumb.tsx has no thumbnail for: ${missing.join(', ')}. Add a \`case '<slug>':\` for each.`)
  }
}
for (const page of PAGES_CATALOG) {
  const relPath = `registry/glaze/pages/${page.file}`
  const absPath = path.join(ROOT, relPath)
  if (!fs.existsSync(absPath)) {
    throw new Error(`Missing page file for ${page.slug}: ${absPath}`)
  }
  const content = publishedSource(absPath)
  const deps = analyzeFileDependencies(content, page.registryName)

  addRegistryItem(
    {
      name: page.registryName,
      type: 'registry:block',
      title: `Page ${page.index} · ${en(page.enTitle, `PAGES_CATALOG.${page.slug}.enTitle`)}`,
      description: en(PAGES_EN[page.slug]?.description, `PAGES_EN.${page.slug}.description`),
      dependencies: deps.dependencies,
      registryDependencies: deps.registryDependencies,
      categories: ['pages', page.category],
      files: [{ path: relPath, type: 'registry:page', target: `components/pages/${page.file}` }],
    },
    new Map([[relPath, content]]),
  )

  const pageEn = PAGES_EN[page.slug]
  pagesApiList.push({
    ...page,
    ...(pageEn?.badge ? { badgeEn: pageEn.badge } : {}),
    ...(pageEn?.description ? { descriptionEn: pageEn.description } : {}),
    ...(pageEn?.highlights ? { highlightsEn: pageEn.highlights } : {}),
    dependencies: deps.dependencies,
    registryDependencies: deps.registryDependencies,
  })
  itemDocData.pages[page.slug] = { api: extractApiInfo(absPath), depLayers: depLayersOf(deps.registryDependencies) }
}

if (untranslated.length) {
  throw new Error(
    `The registry publishes English source, but ${untranslated.length} pieces of Chinese have no translation.\n` +
      `Add them to the file's dictionary under scripts/i18n/examples-en/ (\`node scripts/i18n/examples-en.mjs todo <file>\` prints the missing keys):\n` +
      untranslated.slice(0, 40).join('\n'),
  )
}

// Examples left behind when their item was deleted or renamed
{
  const orphans = [
    ['demos', COMPONENTS_CATALOG],
    ['card-previews', cardsApiList],
  ].flatMap(([folder, items]) => {
    const slugs = new Set(items.map((item) => item.slug))
    return fs
      .readdirSync(path.join(ROOT, 'src/docs/examples', folder))
      .filter((name) => /\.tsx?$/.test(name) && !name.startsWith('shared-') && !slugs.has(name.replace(/\.tsx?$/, '')))
      .map((name) => `src/docs/examples/${folder}/${name}`)
  })
  if (orphans.length) throw new Error(`Examples of items that no longer exist (delete or rename them):\n  ${orphans.join('\n  ')}`)
}

// Docs-site loader maps follow the catalog
writeLoaders(path.join(ROOT, 'src/docs/examples'), {
  components: COMPONENTS_CATALOG,
  cards: cardsApiList,
  blocks: BLOCKS_CATALOG,
  pages: PAGES_CATALOG,
})

// 6. Tools for projects that use Glaze: the rule checker and the rules file for coding agents
const COUNTS = {
  pages: PAGES_CATALOG.length,
  blocks: BLOCKS_CATALOG.length,
  cards: cardsApiList.length,
  ui: COMPONENTS_CATALOG.length,
}
const TOOLS_DIR = path.join(REG_ROOT, 'tools')
ensureDir(TOOLS_DIR)
const GLAZE_LIB_NAMES = fs
  .readdirSync(path.join(REG_ROOT, 'lib'))
  .filter((f) => /\.tsx?$/.test(f))
  .map((f) => f.replace(/\.tsx?$/, ''))
  .sort()
const checkScript = renderCheckScript({
  engineSource: fs.readFileSync(path.join(ROOT, 'scripts/rules/engine.mjs'), 'utf8'),
  rules: RULES,
  phosphorNonIcons: PHOSPHOR_NON_ICONS,
  glazeLibs: GLAZE_LIB_NAMES,
}).replaceAll('__RULES_URL__', `${REGISTRY_BASE_URL}/llms/rules.md`)
const agentRulesMd = renderAgentRules({ counts: COUNTS, base: REGISTRY_BASE_URL, rules: RULES })
const checkScriptPath = 'registry/glaze/tools/glaze-check.mjs'
const agentRulesPath = 'registry/glaze/tools/GLAZE.md'
fs.writeFileSync(path.join(ROOT, checkScriptPath), checkScript, 'utf8')
fs.writeFileSync(path.join(ROOT, agentRulesPath), agentRulesMd, 'utf8')
addRegistryItem(
  {
    name: 'check',
    type: 'registry:file',
    title: 'Glaze Code Check',
    description:
      'Script that checks code written with Glaze for the common mistakes (Radix API, hard-coded colors, off-scale type, wrong icon imports). No dependencies; run `node scripts/glaze-check.mjs`.',
    categories: ['core', 'tools'],
    files: [{ path: checkScriptPath, type: 'registry:file', target: '~/scripts/glaze-check.mjs' }],
  },
  new Map([[checkScriptPath, checkScript]]),
)
addRegistryItem(
  {
    name: 'agent-rules',
    type: 'registry:file',
    title: 'Glaze Rules for Coding Agents',
    description:
      'GLAZE.md for the project root: how to look up and install Glaze items, the rules to follow and how to check the result. Reference it from AGENTS.md or CLAUDE.md.',
    registryDependencies: [depRef('check')],
    categories: ['core', 'tools'],
    files: [{ path: agentRulesPath, type: 'registry:file', target: '~/GLAZE.md' }],
  },
  new Map([[agentRulesPath, agentRulesMd]]),
)

// Write root registry.json and public/r/registry.json
const masterRegistry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'glaze',
  homepage: REGISTRY_HOMEPAGE,
  items: registryItems,
}

fs.writeFileSync(path.join(ROOT, 'registry.json'), JSON.stringify(masterRegistry, null, 2) + '\n', 'utf8')
fs.writeFileSync(
  path.join(PUBLIC_R_DIR, 'registry.json'),
  JSON.stringify(masterRegistry, null, 2) + '\n',
  'utf8',
)

// Write docs generated JSON
fs.writeFileSync(
  path.join(GENERATED_DIR, 'components-api.json'),
  JSON.stringify(componentsApiMap, null, 2) + '\n',
  'utf8',
)
fs.writeFileSync(
  path.join(GENERATED_DIR, 'cards-api.json'),
  JSON.stringify(cardsApiList, null, 2) + '\n',
  'utf8',
)
fs.writeFileSync(
  path.join(GENERATED_DIR, 'blocks-api.json'),
  JSON.stringify(blocksApiList, null, 2) + '\n',
  'utf8',
)
fs.writeFileSync(
  path.join(GENERATED_DIR, 'pages-api.json'),
  JSON.stringify(pagesApiList, null, 2) + '\n',
  'utf8',
)

// ============================================================================
// GENERATE AI AGENT DOCS (public/llms.txt, public/llms-full.txt, public/llms/**)
// ============================================================================
// English view of a component's catalog data, guidance and data attributes (throws if missing)
function componentEn(comp) {
  const where = `component "${comp.slug}"`
  const g = comp.guidance
  return {
    description: en(comp.descriptionEn, `${where} description`),
    whenToUse: g?.whenToUse?.length ? enList(g.whenToUseEn ?? [], `${where} whenToUse`) : [],
    alternatives: (g?.alternatives ?? []).map((alt) => ({ ...alt, when: en(alt.whenEn, `${where} alternative ${alt.slug}`) })),
    keys: (g?.accessibility?.keys ?? []).map((kb) => ({
      key: en(kb.key, `${where} key label`),
      desc: en(kb.descEn, `${where} key ${kb.key}`),
    })),
    reducedMotion: g?.accessibility?.reducedMotion ? en(g.accessibility.reducedMotionEn, `${where} reducedMotion`) : '',
    dataAttributes: (comp.dataAttributes ?? []).map((da) => ({ attr: da.attr, desc: en(da.descEn, `${where} ${da.attr}`) })),
  }
}

// Prop descriptions come from JSDoc, which is English in registry sources
function propDescEn(p, where) {
  if (!p.description) return ''
  return en(p.description, `${where} prop "${p.name}" JSDoc`)
}

function renderComponentMarkdown(comp) {
  const E = componentEn(comp)
  const examples = componentExamples[comp.slug]
  const lines = []
  lines.push(`# ${comp.title}`)
  lines.push('')
  lines.push(`> ${E.description}`)
  lines.push('')
  lines.push(`- Install: \`npx shadcn@latest add @glaze/${comp.slug}\``)
  lines.push(...demoPhotoNote(examples.map((example) => example.code).join('\n')))
  lines.push(`- Import from: \`@/components/ui/${comp.slug}\``)
  lines.push(`- Exports: ${comp.api.exportedComponents.map((c) => `\`${c}\``).join(', ') || `\`${comp.title}\``}`)
  if (comp.baseUiUrl) {
    lines.push(`- Built on: \`${comp.baseUiPackage}\` ([Base UI docs](${comp.baseUiUrl}.md))`)
  }
  if (comp.dependencies.length) {
    lines.push(`- npm dependencies: ${comp.dependencies.map((d) => `\`${d}\``).join(', ')}`)
  }
  if (comp.registryDependencies.length) {
    lines.push(`- Registry dependencies: ${comp.registryDependencies.map((d) => `\`${d}\``).join(', ')}`)
  }
  lines.push(`- Source: /r/${comp.slug}.json · examples as files: /r/${comp.slug}-demo.json`)
  lines.push('')

  lines.push('## Usage')
  lines.push('')
  lines.push('```tsx', examples[0].code, '```', '')
  if (examples.length > 1) {
    lines.push('## Examples')
    lines.push('')
    for (const ex of examples.slice(1)) {
      lines.push(`### ${ex.title ?? ex.id}`, '')
      if (ex.description) lines.push(ex.description, '')
      lines.push('```tsx', ex.code, '```', '')
    }
  }

  if (E.whenToUse.length || E.alternatives.length) {
    lines.push('## When to Use & Alternatives')
    lines.push('')
    if (E.whenToUse.length) {
      for (const item of E.whenToUse) {
        lines.push(`- ${item}`)
      }
      lines.push('')
    }
    if (E.alternatives.length) {
      lines.push('| Alternative | When to Choose It Instead |')
      lines.push('| --- | --- |')
      for (const alt of E.alternatives) {
        lines.push(`| [${alt.title}](/llms/components/${alt.slug}.md) | ${alt.when} |`)
      }
      lines.push('')
    }
  }

  if (E.keys.length || E.reducedMotion) {
    lines.push('## Keyboard & Reduced Motion')
    lines.push('')
    if (E.keys.length) {
      lines.push('| Key | Action |')
      lines.push('| --- | --- |')
      for (const kb of E.keys) {
        lines.push(`| \`${kb.key}\` | ${kb.desc} |`)
      }
      lines.push('')
    }
    if (E.reducedMotion) {
      lines.push(`- **Reduced Motion**: ${E.reducedMotion}`)
      lines.push('')
    }
  }

  // Own props per part; inherited props are linked, not copied
  lines.push('## API Reference')
  lines.push('')
  lines.push(...renderApi(comp.api, { slug: comp.slug, base: REGISTRY_BASE_URL, propDesc: propDescEn }))

  if (E.dataAttributes.length > 0) {
    lines.push('### Data Attributes')
    lines.push('')
    lines.push('| Attribute | Description |')
    lines.push('| --- | --- |')
    for (const da of E.dataAttributes) {
      lines.push(`| \`${da.attr}\` | ${da.desc} |`)
    }
    lines.push('')
  }

  if (comp.cssVars?.length > 0) {
    lines.push('### CSS Variables')
    lines.push('')
    for (const cv of comp.cssVars) {
      lines.push(`- \`${cv}\``)
    }
    lines.push('')
  }

  return lines.join('\n')
}

// Write individual component markdown docs
for (const meta of COMPONENTS_CATALOG) {
  const comp = componentsApiMap[meta.slug]
  fs.writeFileSync(
    path.join(PUBLIC_LLMS_DIR, 'components', `${meta.slug}.md`),
    renderComponentMarkdown(comp),
    'utf8',
  )
}

// Write getting-started.md
const gettingStartedMd = `# Glaze UI — Getting Started & Registry Setup

Glaze is an accessible React 19 design system built on **Base UI 1.10** (\`@base-ui/react\`), **Tailwind CSS v4**, **Recharts v3**, **Phosphor Icons** (\`@phosphor-icons/react\`), and **shadcn/ui Registry**.

## 1. Configure \`components.json\`

Add the \`@glaze\` registry namespace to your project's \`components.json\`:

\`\`\`json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "glaze",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "css": "src/styles/glaze.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "iconLibrary": "phosphor",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "registries": {
    "@glaze": "${REGISTRY_BASE_URL}/r/{name}.json"
  }
}
\`\`\`

## 2. Install Base Style & Tokens

\`\`\`bash
npx shadcn@latest add @glaze/style
\`\`\`

Import the generated stylesheet in your app entry (e.g., \`src/main.tsx\`):

\`\`\`tsx
import './styles/glaze.css'
\`\`\`

Wrap your app root with \`TooltipProvider\` and \`ToastProvider\` (plus optional \`IconContext.Provider\` from \`@phosphor-icons/react\`):

\`\`\`tsx
import { IconContext } from '@phosphor-icons/react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ToastProvider } from '@/components/ui/toast'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <IconContext.Provider value={{ weight: 'regular' }}>
      <TooltipProvider delay={160}>
        <ToastProvider>{children}</ToastProvider>
      </TooltipProvider>
    </IconContext.Provider>
  )
}
\`\`\`

## 3. Install Components, Cards, Blocks, or Full Pages

\`\`\`bash
# Install UI primitives & charts (${COMPONENTS_CATALOG.length} available)
npx shadcn@latest add @glaze/button @glaze/dialog @glaze/calendar @glaze/data-table

# Install Bento business cards (${cardsApiList.length} available)
npx shadcn@latest add @glaze/status-card @glaze/area-trend-card @glaze/data-table-card

# Install reusable composite Blocks (${blocksApiList.length} available)
npx shadcn@latest add @glaze/auth-login-block @glaze/data-management-block @glaze/calendar-booking-block

# Install a complete application Page (${pagesApiList.length} available)
npx shadcn@latest add @glaze/page-mail-desk
\`\`\`

Every item has its own page with the install command, a working example and every prop: \`/llms/components/<slug>.md\`, \`/llms/cards/<slug>.md\`, \`/llms/blocks/<slug>.md\`, \`/llms/pages/<slug>.md\`.

## 4. Give Your Coding Agent the Rules

\`\`\`bash
npx shadcn@latest add @glaze/agent-rules
\`\`\`

This adds \`GLAZE.md\` (lookup order, rules, links) and \`scripts/glaze-check.mjs\` (a checker with no dependencies) to the project. Point your agent at it from \`AGENTS.md\` or \`CLAUDE.md\` with one line, such as \`Read GLAZE.md before writing UI.\`, and have it run \`node scripts/glaze-check.mjs\` after it writes code. The checked rules are listed in [/llms/rules.md](/llms/rules.md).
`
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'getting-started.md'), gettingStartedMd, 'utf8')

// Write foundations.md
const foundationsMd = `# Glaze Design Foundations & Strict Rules for AI Agents

## Canvas, Cards & Controls (CRITICAL)
- Page canvas background MUST be \`bg-glaze-canvas\` (\`--glaze-canvas\`: \`#F6F7FA\` light / \`#0D0F13\` dark).
- Cards (\`<Tile>\`) draw their own hairline border one step off their background (\`--glaze-hairline\` on white cards, a slightly deeper shade of the tone on tinted ones) and have **NO box-shadow**. Do NOT add \`border-*\` or \`shadow-*\` classes to a \`<Tile>\`. A white card container that is not a \`<Tile>\` is \`rounded-tile bg-glaze-n0\`; when it needs the same edge, add \`border border-glaze-hairline\`.
- Border radius scale:
  - \`rounded-tile\` (\`24px\`): \`Tile\`, \`Dialog\`, \`Drawer\`
  - \`rounded-overlay\` (\`20px\`, the curve of a 40px pill): floating popups (\`Menu\`, \`Select\`, \`Popover\`, \`Combobox\`, \`ContextMenu\`, \`Toast\`)
  - \`rounded-inner\` (\`14px\`): inset blocks and multiline surfaces (\`Textarea\`, \`FieldSet\`, \`Accordion\`, \`Collapsible\`), the options inside a popup (\`MenuItem\`, \`SelectItem\`: popup radius minus its 6px padding), and any cell that holds two lines
  - \`rounded-control\` (\`10px\`): list rows, slider tracks
  - \`rounded-item\` / \`rounded-icon\` (\`8px\`): small inline items, icon boxes
  - \`rounded-thumb\` (\`6px\`): \`Kbd\`
  - \`rounded-full\`: ALL single-line controls — \`Button\`, \`Toggle\`, \`Input\`, \`Select\`, \`Combobox\`, \`Autocomplete\`, \`DatePicker\`, \`NumberField\` (\`PILL_CONTROL\`), and the rail and items of \`Tabs\`, \`SegmentedControl\`, \`ToggleGroup\`, \`Toolbar\`, \`Menubar\` — plus tags, \`Switch\`, avatars and progress bars.
- Single-line controls are \`40px\` tall (\`h-10\`), small ones \`32px\` (\`h-8\`). Fields use \`PILL_CONTROL\` + \`CONTROL_SOFT\` / \`CONTROL_WHITE\` from \`@/lib/motion\`: borderless by default, with an accent focus ring.
- Cards size to their content. When a short card sits beside a tall one, give it more content or change its grid span; do not let \`justify-between\` push content to the top and bottom with a hole in the middle.

## Four-Layer Architecture & Top-Down Lookup Protocol
Before writing any custom UI, check existing Glaze assets in **top-down order** using [the compact catalog](/llms/catalog-compact.md):
1. **Pages** (\`@/components/pages/*\`, URL \`/pages\`): ${pagesApiList.length} full end-to-end application pages previewable standalone at \`/view/pages/<slug>\`. Check first for full-screen reference structure and palette usage.
2. **Blocks** (\`@/components/blocks/*\`, URL \`/blocks\`): ${blocksApiList.length} reusable multi-component business modules (Auth, KPI Overview, CRUD Data Management, Pricing, Calendar Booking, AI Workbench, Approvals, API Keys, etc.). Install a Block whenever a section matches a business workflow.
3. **Cards** (\`@/components/cards/*\`, URL \`/cards\`): ${cardsApiList.length} specialized Bento tile components across S/W/T/L/F sizes. Never hand-roll a card that already exists (e.g., KPI metric, sparkline, progress ring, weather, order tracking, API key, poll, approval request, countdown).
4. **UI Components** (\`@/components/ui/*\`): ${COMPONENTS_CATALOG.length} atomic Base UI, primitive, chart, AI, and topology components. Compose \`<Tile>\` + UI components only when no Block or Card covers the requirement.

## Typography
- Default font stacks (all SIL OFL): \`--font-display\` and \`--font-sans\` use \`Inter\` for Latin and digits; Chinese always falls to the system font (\`PingFang SC\` / \`Microsoft YaHei UI\`), so there is no CJK webfont to load. \`--font-mono\` is \`IBM Plex Mono\` with the same CJK fallbacks. Load Inter yourself (Google Fonts, \`@fontsource-variable/inter\`, \`next/font\`); without it the stack falls back to the OS UI font. Override \`--font-display\`, \`--font-sans\` and \`--font-mono\` via \`@theme\` (or \`@theme inline\` for \`next/font\` / Astro Fonts CSS variables) after importing \`glaze.css\`.
- Chinese pages (\`<html lang="zh-…">\`): curly quotes, dashes and ellipses come from the system CJK font at full width (the local-only \`Glaze CJK Punct\` face), and \`tracking-tight\` resolves to \`0\`. Set \`lang\` on \`<html>\`; nothing else is needed.
- Global defaults: \`font-optical-sizing: auto\`, \`font-variant-numeric: tabular-nums\`, \`text-autospace: normal\`, and \`font-synthesis-style: none\` (prevents faux-italic distortion on CJK).
- Font smoothing: light surfaces keep the system default; grayscale \`antialiased\` is applied only on dark surfaces (\`.dark\`, \`.glaze-on-dark\`).
- Type scale (use only these, never \`text-[13px]\`): \`text-2xs\` 11 (badges, key caps, axis ticks), \`text-xs\` 12 (meta, tag text), \`text-sm\` 14 (body, controls, tables), \`text-base\` 16 (small headings), \`text-lg\` 18, \`text-xl\` 20 (card titles), \`text-2xl\` 24, \`text-3xl\` 30 (mid-size figures), \`text-4xl\` 36 (page titles), \`text-5xl\` 48 / \`text-6xl\` 60 (hero figures).
- Sentences (descriptions, the second line of a list row, hints) are \`text-sm\`; \`text-xs\` is for meta only (time, counts, units, tags).
- Weights: \`400\` body, \`500\` (\`font-medium\`) labels and controls, \`600\` (\`font-semibold\`) titles, \`700\` (\`font-bold\`) only for figures at \`text-3xl\` and above. No \`font-bold\` at 14px or below, no \`font-semibold\` at 12px or below.
- Line height comes with the size (\`text-2xs\` 16px, \`text-xs\` 18px, \`text-sm\` 22px, then Tailwind's defaults); override with a scale step (\`leading-5\`) written after the size class. Tracking is \`tracking-tight\` (titles and figures from 20px) or \`tracking-wide\` (uppercase micro labels), nothing else.
- Text colors: \`n900\` body and titles (page titles too — never a colored title), \`n700\` labels, \`n600\` descriptions, \`n500\` meta text at \`text-xs\` or smaller (times, counts, units), placeholders and decorative icons — never text at \`text-sm\` or above.
- Numbers use the body font (tabular figures are on globally); \`font-glaze-mono\` is for code, commands, hashes and IDs.

## Color Tokens
- **One accent** (\`accent\`): focus rings, selected states, links, progress and the first chart series read \`glaze-accent-*\` (\`bg-glaze-accent-100\`, \`text-glaze-accent-700\`, \`ring-glaze-accent-500\`, \`HUE_PALETTES.accent\`). Components with a \`hue\` prop default to \`'accent'\`. Never hard-code \`periwinkle\` (or any other hue) in those places.
- **Setting the brand color**: \`accent\` points at periwinkle by default. Put \`glaze-accent-<hue>\` (one of the 9 hues) on \`<html>\` or any container, or assign \`--glaze-accent-50 … --glaze-accent-900\` yourself for a custom brand scale. App-wide accents go on \`<html>\` so portalled overlays follow.
- **9 Pastel Hue Families** (\`PastelHue\`): \`sky\`, \`mint\`, \`peach\`, \`lilac\`, \`rose\`, \`lemon\`, \`aqua\`, \`periwinkle\`, \`coral\` — each with 6 shades: \`50, 100, 300, 500, 700, 900\`. \`Hue\` = \`PastelHue | 'accent'\`.
- **15 Tile Tones** (\`TileTone\`): \`white\`, \`accent\`, 9 pastel hues, and 4 deep tones (\`sky-dark\`, \`lilac-dark\`, \`aqua-dark\`, \`ink\`).
- **3 Bento Color Modes & Curated Palettes** (\`BENTO_PALETTES\` in \`@/lib/tokens\`, full guide in [/llms/color-recipes.md](/llms/color-recipes.md)):
  - **Restrained** (\`monochrome-pro\`): ~70% \`white\`, ~20% \`accent\`, ≤2 deep anchors — for finance terminals, enterprise admin, cloud ops, and settings.
  - **Harmonious** (\`mineral-cool\`, \`glaze-studio\`): ~55% \`white\`, 2–3 analogous pastel hues, 1 matching deep anchor — for AI studios, engineering workspaces, and analytics.
  - **Expressive** (\`botanical\`, \`warm-editorial\`, \`pastel-bento\`): ~40–45% \`white\`, 3 coordinated pastel hues, 1 deep anchor — for personal OS, smart home, creator hubs, and Bento showcases.
  - Blocks and other reusable sections stay on \`white\`, \`accent\` and at most one deep tile so they follow the host page; another hue only carries status (\`mint\` healthy, \`peach\` warning, \`coral\` failure).
  - Keep dense cards (tables, forms, long lists, complex charts, \`L\`/\`F\` tiles) on \`tone="white"\`; assign pastel tones to \`S\`/\`W\` highlight tiles; avoid adjacent identical pastel tones or adjacent deep tiles.
- **Charts**: series default to \`DATAVIZ_PALETTES.series\` (accent, deep accent, neutral, light accent; other hues only from the fifth series). Pass \`DATAVIZ_PALETTES.categorical\` only for unrelated categories.
- **Status tags** (\`StatusPill\`, \`HueTag\`): at most one per card, only where the status needs attention. Write deltas (\`+18.4%\`) as colored text without a pill.
- **5 Semantic Statuses** (\`Status\`): \`normal\` (mint), \`warning\` (peach), \`error\` (coral), \`info\` (sky), \`disabled\` (neutral).
- **NEVER hard-code hex or \`bg-white\`** in class names. Use token utilities (\`bg-glaze-canvas\`, \`bg-glaze-n25\`, \`text-glaze-n900\`, \`bg-glaze-sky-100\`, \`text-glaze-sky-700\`) or \`var(--glaze-*)\` in inline styles. \`HUE_PALETTES\` / \`TILE_THEMES\` / \`SEMANTIC_TOKENS\` / \`DATAVIZ_PALETTES\` values are \`var(--glaze-*)\` references that follow the active theme; literal hex per theme lives in \`HUE_HEX[mode]\`.

## Dark Mode (class-driven, CSS variables only)
- Toggle \`.dark\` on \`<html>\`. Inline \`THEME_INIT_SCRIPT\` from \`@/lib/theme\` in \`<head>\` to avoid a flash; read/write the preference (\`light | dark | system\`, localStorage key \`glaze-theme\`) with \`useTheme()\` or drop in \`<ThemeToggle />\` (\`@glaze/theme-toggle\`, variants \`icon\` / \`segmented\`).
- **Mirrored scales**: neutral \`n0\` is always the tile surface and \`n900\` always body text. Hue steps \`50/100/300\` become deep low-chroma tints in dark, \`700/900\` become light text, \`500\` stays. So \`bg-glaze-<hue>-100\` + \`text-glaze-<hue>-700|900\` works in both themes.
- **Inverse fills**: primary buttons, tooltips, checked states use \`bg-glaze-inverse text-glaze-on-inverse\` (hover \`bg-glaze-inverse-hover\`). Inside a pastel \`<Tile>\` the inverse fill is the card's own deep color (\`theme.ink\`), so a primary \`<Button>\` there needs no extra classes. Text on a solid \`bg-glaze-<hue>-700|900\` fill is \`text-glaze-on-inverse\`, not \`text-white\`. Small text does not go on a \`500\` fill (white reaches only about 3:1 there): a chip that carries text (count badge, selected marker) is \`bg-glaze-<hue>-700 text-glaze-on-inverse\`, and text that must sit on a \`500\` fill is \`text-glaze-on-accent-ink\` (dark in both themes; \`inkOn(fill)\` from \`@/lib/tokens\` picks the readable text color for any chart fill). Icons and knobs on a \`500\` fill (switch thumb, check mark) use \`text-glaze-on-accent\` / \`bg-glaze-on-accent\`, white in both themes.
- **Shadows**: \`shadow-glaze-subtle\` for small controls and raised pills, \`shadow-glaze-knob\` for slider / switch thumbs, \`shadow-glaze-overlay\` / \`shadow-glaze-modal\` for floating layers. Never \`shadow-[…rgba(…)]\`.
- **Tracks & pills**: \`bg-glaze-track\` for progress and meter tracks; \`bg-glaze-rail\` for the rail behind a group of options (\`Tabs\`, \`SegmentedControl\`, \`ToggleGroup\`, \`Toolbar\`, \`Menubar\`): it is translucent, so it shows on the page background, on white cards and on pastel cards alike. \`secondary\` \`Button\` and \`Toggle\` use the same fill, with \`bg-glaze-rail-hover\` on hover. Inside \`Tile\` and \`glaze-on-dark\` it is set for you; on any other mid-tone or deep background (\`bg-glaze-<hue>-300\` and darker, \`bg-glaze-<hue>-dark\`) add \`[--glaze-rail:var(--glaze-n50)] [--glaze-rail-hover:var(--glaze-n100)]\` to that container so the fill is solid and the text stays readable. \`bg-glaze-raised\` for the active pill / thumb sitting on a rail, \`bg-glaze-scrim\` for modal backdrops.
- **Always-dark surfaces** (deep tiles, code blocks, dark bubbles) add the \`glaze-on-dark\` class so nested scales resolve to their light values; backgrounds are \`bg-glaze-ink\`, \`bg-glaze-sky-dark\`, \`bg-glaze-lilac-dark\`, \`bg-glaze-aqua-dark\`. White text and tints inside them are \`text-glaze-n0\` / \`bg-glaze-n0/15\` (or \`theme.ink\` / \`alpha(theme.ink, 15)\` in a deep tile), never \`text-white\` / \`rgba(255,255,255,…)\`.
- **Glass on pastel tiles**: use \`glass(0.6)\` from \`@/lib/tokens\` or the \`glaze-glass-60\` utility instead of \`bg-white/60\`. Per-tile foregrounds come from \`theme.ink\` / \`theme.onInk\`; detect the white tile with \`theme.id === 'white'\`; build translucent colors with \`alpha(color, 25)\`.
- **Overlays** (\`.glaze-popup\`, Dialog, Drawer, Toast, \`.glaze-elevated\`) automatically use a one-step-lifted neutral scale in dark. Add \`.light\` / \`.dark\` to any container to pin a sub-tree to one theme.

## Base UI v1.10 Conventions (DO NOT USE RADIX PATTERNS)
- **NEVER** pass \`asChild\` (that is Radix UI). Base UI uses the \`render\` prop (e.g., \`<DialogTrigger render={<Button>Open</Button>} />\`).
- Import directly from single component files: \`@/components/ui/button\`, \`@/components/cards/status-card\`, \`@/components/blocks/auth-login-block\`, \`@/lib/tokens\`, \`@/lib/motion\`.
- Utility class merger is \`import { cn } from 'cn'\` (\`shadcn-ui/cn\`).
- Icons: two roles. UI icons (buttons, inputs, menus, list rows, inline status; 14–20px, single color) use \`@phosphor-icons/react\`, boxed with \`<ItemIcon>\` when tinted; a project already on \`lucide-react\` (\`strokeWidth={1.75}\`) or \`@remixicon/react\` may keep it, but use one UI library per app. Feature icons (card hero, app entry, empty and result states; 24px+) use Kubai inside \`<FeatureIcon>\`: \`import WalletIcon from 'kubai-icons-react/icons/wallet'\`, \`<FeatureIcon><WalletIcon /></FeatureIcon>\` (the wrapper sets color and size); names in \`/llms/icons.md\`. The import path picks the style: \`/icons/*\` is layered (default), \`/duotone/icons/*\` duotone, \`/line/icons/*\` line (\`variant\`, \`strokeWidth\`); keep one style per page. Never put Kubai icons in controls or rows.

## Customizing Components (shadcn-style)
- Every rendered part accepts \`className\` (merged last with \`cn\`, so it wins) and forwards the rest of its HTML / Base UI props. Do not look for style props like \`maxWidth\`, \`width\` or \`xxxClassName\`; they do not exist.
- Your event handlers run before the built-in ones. Call \`event.preventBaseUIHandler()\` in a handler to skip what the component would do next.
- Most change callbacks, such as \`onValueChange\` and \`onOpenChange\`, get \`eventDetails\` as the second argument: \`eventDetails.reason\` tells what caused the change and \`eventDetails.cancel()\` keeps the current state.
- Composite components are composition-only, with shadcn names: the root keeps the plain name (\`Drawer\`, \`Select\`, \`Tooltip\`) and parts are \`DrawerTrigger\`, \`DrawerContent\`, \`DrawerHeader\`, \`DrawerTitle\`, \`DrawerFooter\`, \`SelectTrigger\`, \`SelectItem\`… There are no \`title\` / \`footer\` / \`items\` / \`options\` shortcut props. Glaze-only components (charts, AI, topology, \`SegmentedControl\`, \`StatusPill\`) take data props and also export composable parts.
- Every part carries \`data-slot="<component>-<part>"\`; style descendants from a parent with \`[&_[data-slot=drawer-footer]]:justify-between\`.
- Root state props (\`open\`, \`defaultOpen\`, \`onOpenChange\`, \`value\`, \`onValueChange\`, \`disabled\`…) pass straight through to Base UI.
- Glaze's prop tables list only the props Glaze adds. Each part names what it inherits (a Base UI part, an HTML element, a Recharts or TanStack type) with a link to that library's own page; read it there.

## Data in Cards, Blocks and Pages
- Blocks and cards take their data through props; do not edit an installed file to change its data. A block renders sample content when given no props. A card renders what you pass: required props are marked in its table, and its page has a working example.
- Data a block changes itself (rows added or deleted, items reordered, requests approved) comes as three props: \`x\` (controlled), \`defaultX\` (initial value) and \`onXChange(next, eventDetails)\`. Keep it in your own state or store by passing \`x\` and \`onXChange\`; \`eventDetails.cancel()\` rejects a change.
- Actions that leave a block (submit, send, pay, approve, export) call an \`onXxx\` prop.
- Pages are templates, not components with a data API: install one, then edit the file. Their sample data sits in constants near the top.
- The installed source is English. Pass your own copy through props or children for another language.

## Check Your Code
- \`npx shadcn@latest add @glaze/check\` adds \`scripts/glaze-check.mjs\`. Run \`node scripts/glaze-check.mjs\` after writing UI code; it reports \`file:line\` for Radix API, hard-coded colors, off-scale type, wrong icon imports and the other rules in [/llms/rules.md](/llms/rules.md).

## 4-Column Dense Bento Grid
- Use \`<Grid>\` (\`.glaze-grid\`: 4 cols desktop, 2 cols tablet, 1 col mobile, 16px gap, \`grid-auto-flow: row dense\`).
- Tile sizes:
  - \`s\` (1×1, min 200px)
  - \`w\` (2×1, min 200px)
  - \`t\` (1×2, min 416px)
  - \`l\` (2×2, min 416px)
  - \`f\` (full-width 4×auto); outside a \`<Grid>\`, it fills its parent with no minimum height
- A card accepts only the sizes its layout works at: see \`Sizes\` on its page or in [the catalog](/llms/catalog-compact.md) (\`S/W\` = \`s\` or \`w\`; the letter in the code is the default). Any other \`size\` is a type error: pick a card that lists the size you need.

## Typeset (rendered Markdown, CMS & AI output)
- Install \`@glaze/typeset\` and \`@import "./typeset.css"\` after \`glaze.css\`. Wrap HTML you do not control in \`<div class="typeset">\`; never hand-style \`h2 / p / ul / table\` of rendered Markdown with utilities.
- Presets only reassign variables: \`typeset-docs\` (docs pages), \`typeset-chat\` (chat bubbles / streamed answers), \`typeset-reading\` (long-form), \`typeset-compact\` (cards, popovers). Tune with \`--typeset-size\`, \`--typeset-leading\`, \`--typeset-flow\` (also \`--typeset-font-body|heading|mono\`, \`--typeset-h1..h4\`, \`--typeset-ink\`, \`--typeset-link\`).
- Add \`typeset-inherit\` on pastel / deep Tiles and chat bubbles so every ink follows the surrounding text colour. Opt a subtree out with \`not-typeset\` or \`data-not-typeset\`; wrap wide tables in \`<div class="typeset-scroll">\`.
- Rules live in \`@layer components\` with zero specificity, so utilities always win; spacing is \`margin-block-start\` only (safe while streaming). Typeset sets no max-width — size the container (e.g. \`max-w-[68ch]\`).

## Copy Rules (UI text you write with Glaze)
These apply in any UI language.
- Do not explain the UI in the UI. No subtitle under a heading that says what the section is, what it supports, or how to operate it ("Supports…", "You can…", "Drag to…"). Affordances (drag handles, segmented controls, placeholders, empty states) carry that.
- Subtitles and descriptions hold data or state only ("5 members · 2 admins", "Saved 2s ago"). No data → no subtitle; leave optional \`subtitle\` / \`description\` props unset.
- Use the plain everyday word, never an invented or literally translated term ("card", not "tile" or "cell"; "font size, line height, spacing", not "rhythm"; "color", not "hue family"). Names are short nouns; buttons are short verbs ("Sign in", not "Sign in now"); do not mix two languages in one label.
- No self-praise or implementation trivia in user-facing text ("pure CSS", "GPU-composited", "enterprise-grade", "out of the box"). Sample data should look like a real product, not be about the component library itself.

## Motion Rules (CSS-First, GPU-Composited)
- NEVER use \`backdrop-blur\` on modal/drawer backdrops.
- \`PRESS_SCALE\` (\`0.97\`) is ONLY for standalone compact actions (\`Button\`, \`Toggle\`, \`Checkbox\`, \`Radio\`, \`ToolbarButton\`). NEVER scale popup triggers, \`Select\`, \`Tabs\`, \`Switch\`, or \`Tile\`.
- Duration tiers: Fast \`150ms/120ms\` (popups & press), Base \`200ms/150ms\` (tabs, switch, dialog, accordion), Emphasized \`300ms/220ms\` (drawer) & \`360ms\` (3D stacked toast).

## Accessibility & Reduced Motion Contract
- With **reduced motion**, \`@media (prefers-reduced-motion: reduce)\` disables CSS transitions and keyframes. Motion components check \`useReducedMotion()\` or \`useReducedMotionPreference()\`. Recharts charts use \`useChartAnimate(animate)\` from \`@/components/ui/chart\` to turn off SVG animations.
- For **keyboard navigation in charts**, pass a nonempty \`a11ySummary\` array to \`ChartContainer\` to enable focus and \`aria-live="polite"\` announcements. \`LineChart\`, \`AreaChart\`, \`BarChart\`, \`PieChart\`, \`RadarChart\`, \`ComposedChart\`, and \`WaterfallChart\` supply it for their data. Use ← / ↑ for the previous point, → / ↓ for the next, and Home / End for the first or last. Esc clears the active point and keeps focus on the chart.
- To **reorder items with the keyboard**, focus a \`SortableList\` handle or a \`KanbanBoardBlock\` task. Press Space or Enter to pick it up and again to drop it. Use ↑ / ↓ to reorder and ← / → to move tasks between columns. Esc cancels the move. Tab drops the item and moves focus to the next control. In \`GanttBlock\`, focus a bar and use ← / → to move it, Shift + ← / → to change its end date, and ↑ / ↓ to go to another task. See [the selection guide](/llms/selection-guide.md) for focus and announcement behavior.
`
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'foundations.md'), foundationsMd, 'utf8')

// Write selection-guide.json for human docs (/<locale>/docs/selection-guide)
const selectionGuideData = {
  groups: SELECTION_GROUPS.map((group) => {
    const groupEn = SELECTION_GROUPS_EN[group.id]
    return {
      id: group.id,
      title: group.title,
      enTitle: group.enTitle,
      items: group.items.map((item) => {
        const meta = componentCatalogBySlug.get(item.slug)
        const itemEn = groupEn?.items?.[item.slug]
        return {
          slug: item.slug,
          title: meta.title,
          cnTitle: meta.cnTitle,
          bestFor: item.bestFor,
          ...(itemEn?.bestFor ? { bestForEn: itemEn.bestFor } : {}),
          avoidWhen: item.avoidWhen,
          ...(itemEn?.avoidWhen ? { avoidWhenEn: itemEn.avoidWhen } : {}),
        }
      }),
    }
  }),
  contracts: RUNTIME_CONTRACTS.map((c) => {
    const cEn = RUNTIME_CONTRACTS_EN[c.id]
    const surfaceEn = cEn?.surface ?? c.enSurface
    const keyboardEn = cEn?.keyboard ?? c.enKeyboard
    const reducedMotionEn = cEn?.reducedMotion ?? c.enReducedMotion
    return {
      id: c.id,
      surface: c.surface,
      ...(surfaceEn ? { surfaceEn } : {}),
      components: (c.components ?? []).map((slug) => {
        const meta = componentCatalogBySlug.get(slug)
        if (!meta) throw new Error(`Unknown component slug "${slug}" in RUNTIME_CONTRACTS`)
        return { slug, title: meta.title }
      }),
      blockSlugs: (c.blockSlugs ?? []).map((slug) => {
        if (!BLOCKS_CATALOG.some((b) => b.slug === slug)) throw new Error(`Unknown block slug "${slug}" in RUNTIME_CONTRACTS`)
        return slug
      }),
      keys: c.keys,
      keyboard: c.keyboard,
      ...(keyboardEn ? { keyboardEn } : {}),
      reducedMotion: c.reducedMotion,
      ...(reducedMotionEn ? { reducedMotionEn } : {}),
    }
  }),
}
fs.writeFileSync(
  path.join(GENERATED_DIR, 'selection-guide.json'),
  JSON.stringify(selectionGuideData, null, 2) + '\n',
  'utf8',
)

// Write selection-guide.md (Top-down routing + anti-reinvent + decision matrices + accessibility runtime contract)
const ROUTING_HEADING = '## Intent-to-Asset Routing (Start Here)'
const REINVENT_HEADING = '## Do Not Reinvent (Common Hand-Rolled UI vs. Existing Glaze Assets)'
const selectionGuideLines = [
  '# Glaze Component Selection Guide & Keyboard Contract',
  '',
  '> Top-down asset routing (Pages -> Blocks -> Cards -> UI), anti-reinvention checklist, decision tables for similar components, and runtime keyboard/reduced-motion contracts.',
  '',
  '## Top-Down Lookup Protocol (Check Before Coding)',
  '',
  'Glaze ships **' + pagesApiList.length + ' Pages**, **' + blocksApiList.length + ' Blocks**, **' + cardsApiList.length + ' Cards**, and **' + COMPONENTS_CATALOG.length + ' UI Components**. Always check [/llms/catalog-compact.md](/llms/catalog-compact.md) in this order before writing custom markup:',
  '',
  '1. **Full Page?** Check the ' + pagesApiList.length + ' Pages first for reference layouts, navigation shells, and palette recipes.',
  '2. **Business Section / Workflow?** Check the ' + blocksApiList.length + ' Blocks (auth, KPI overview, CRUD table + drawer, billing, RBAC, audit log, approvals, Kanban, AI workbench, trading desk, checkout, etc.).',
  '3. **Bento Card / Widget?** Check the ' + cardsApiList.length + ' Cards (S/W/T/L/F). Install the matching card with `npx shadcn@latest add @glaze/<slug>` instead of rebuilding `<Tile>` interiors from scratch.',
  '4. **Custom Composition?** Only when no Block or Card fits, compose `<Tile>` + atomic UI components from the ' + COMPONENTS_CATALOG.length + ' UI primitives.',
  '',
  ROUTING_HEADING,
  '',
  '| User Requirement / Intent | Check Block First | Check Card Next | Atomic UI Fallback |',
  '| --- | --- | --- | --- |',
  '| Sign-in, OTP, Passkey, onboarding | `auth-login-block`, `auth-onboarding-wizard-block`, `auth-security-recovery-block` | `otp-verify-card` | `form`, `input`, `password-field`, `otp-field`, `questionnaire`, `stepper` |',
  '| Dashboard KPIs & metrics | `dashboard-kpi-overview-block`, `analytics-growth-block` | `metric-card`, `spark-metric-card`, `multi-metric-card`, `hero-metric-card`, `compare-card`, `globe-visitors-card` | `tile`, `rolling-number`, `spark-chart`, `date-picker`, `globe` |',
  '| CRUD admin table + drawer | `data-management-block`, `audit-log-block`, `csv-import-block` | `data-table-card` | `data-table`, `drawer`, `dialog`, `action-bar` |',
  '| Billing, pricing, subscription, checkout | `pricing-comparison-block`, `billing-usage-block`, `commerce-checkout-flow-block` | `subscription-plan-card`, `budget-meter-card`, `forecast-alert-card`, `invoice-history-card` | `credit-card-field`, `phone-field`, `qr-code`, `meter`, `progress`, `tabs`, `table` |',
  '| Order fulfillment & catalog | `commerce-order-fulfillment-block`, `commerce-product-catalog-block` | `order-tracking-card`, `member-code-card` | `stepper`, `data-table`, `barcode`, `matrix-code`, `inline-edit`, `drawer`, `carousel`, `lightbox` |',
  '| Approvals, polls, onboarding, reviews | `workspace-approval-center-block`, `workspace-onboarding-hub-block`, `workspace-review-comments-block` | `approval-request-card`, `poll-card`, `nps-score-card`, `checklist-card` | `drawer`, `checkbox`, `questionnaire`, `trigger-menu`, `action-bar`, `status-pill`, `confetti` |',
  '| Project Kanban, Gantt chart, backlog, roadmap, schedule | `gantt-block`, `kanban-board-block`, `sortable-list-block`, `workspace-roadmap-block`, `schedule-assign-block`, `calendar-booking-block` | `kanban-mini-card`, `gantt-schedule-card`, `phase-timeline-card`, `schedule-agenda-card`, `calendar-card` | `sortable-list`, `calendar`, `date-picker`, `week-picker`, `month-picker`, `time-field`, `timeline`, `stepper` |',
  '| Settings, team RBAC, API keys, integrations | `settings-account-block`, `team-members-block`, `roles-permissions-block`, `settings-api-webhooks-block`, `settings-integrations-block` | `api-key-card`, `webhook-retry-card`, `members-card`, `quick-settings-card`, `brand-color-card` | `switch`, `phone-field`, `color-picker`, `qr-code`, `key-value-list`, `copy-button`, `action-bar` |',
  '| AI chat, agent ops, RAG, eval, playground | `ai-chat-workbench-block`, `ai-agent-ops-block`, `ai-knowledge-rag-block`, `ai-eval-guardrail-block`, `ai-prompt-playground-block` | `ai-prompt-bar-card`, `ai-approval-card`, `ai-token-budget-card`, `ai-agent-status-card`, `ai-voice-card`, `ai-guardrail-card`, `ai-clarify-card`, `ai-plan-queue-card`, `ai-sources-card` | `ai-conversation`, `ai-prompt-input`, `ai-reasoning`, `ai-chain-of-thought`, `ai-tool-call`, `ai-trace-waterfall`, `ai-diff-review`, `ai-artifact`, `scrub-slider` |',
  '| DevOps, CI/CD, on-call, logs, topology | `devops-release-gate-block`, `ops-incident-command-block`, `ops-cicd-console-block`, `topology-health-panel-block` | `status-card`, `uptime-strip-card`, `code-deploy-card`, `pipeline-run-card`, `live-log-card`, `on-call-card`, `ssl-cert-expiry-card`, `server-resource-card` | `topology-canvas`, `topology-node`, `topology-edge`, `topology-inspector`, `json-viewer`, `hold-button` |',
  '| Finance, trading, portfolio, FX | `stock-trading-block`, `market-overview-block`, `portfolio-overview-block`, `finance-transfer-fx-block`, `finance-pnl-journal-block` | `quote-card`, `portfolio-summary-card`, `sector-heatmap-card`, `order-book-card`, `market-movers-card`, `currency-converter-card`, `bank-card-card`, `swipe-transfer-card`, `savings-goal-card` | `iban-field`, `swipe-to-confirm`, `waterfall-chart`, `sankey-chart`, `treemap-chart`, `composed-chart`, `heatmap-chart` |',
  '| Social, creator profile, landing showcase | `social-creator-hub-block`, `social-feed-composer-block`, `social-landing-showcase-block` | `profile-card`, `social-follower-card`, `social-platform-row-card`, `social-qr-card`, `social-github-contrib-card`, `rating-card` | `avatar`, `emoji-picker`, `qr-code`, `hue-tag`, `rating`, `feature-icon`, `carousel`, `lightbox`, `aspect-ratio` |',
  '| Smart home, personal OS, life tracking | `dashboard-arrange-block`, `dashboard-command-search-block` | `weather-card`, `weather-forecast-card`, `temperature-card`, `power-flow-card`, `floor-plan-sensor-card`, `media-player-card`, `pomodoro-card`, `habit-tracker-card`, `streak-card`, `countdown-card`, `flight-route-card`, `event-ticket-card`, `photo-adjust-card` | `slider`, `scrub-slider`, `switch`, `segmented-control`, `command` |',
  '| Inbox, notifications, file browser | `split-inbox-block`, `notifications-inbox-block`, `file-browser-block` | `notification-digest-card`, `file-list-card`, `file-dropzone-card`, `chat-preview-card` | `resizable`, `tree-view`, `breadcrumb`, `overflow-list`, `file-upload`, `scroll-area` |',
  '',
  REINVENT_HEADING,
  '',
  '| Do NOT Hand-Roll This | Install & Use Instead |',
  '| --- | --- |',
  '| Custom card shell (`rounded-2xl border shadow bg-white`) | `<Tile tone="..." size="s|w|t|l|f">` (`@glaze/tile`) |',
  '| Custom KPI box with figure, unit, delta, sparkline | `MetricCard`, `SparkMetricCard`, `MultiMetricCard`, `HeroMetricCard` |',
  '| Custom circular progress / score gauge | `RingCard`, `GaugeCard`, `RadialGoalsCard`, or `Progress` / `RadialChart` |',
  '| Custom API key / secret mask + copy row | `KeyValueList` (`@glaze/key-value-list`), `CopyButton`, or `ApiKeyCard` |',
  '| Custom collapsible JSON payload viewer | `JsonViewer` (`@glaze/json-viewer`) |',
  '| Custom hold-to-confirm destructive button | `HoldButton` (`@glaze/hold-button`) or `HoldActionCard` |',
  '| Custom slide / swipe-to-confirm control for payments or transfers | `SwipeToConfirm` (`@glaze/swipe-to-confirm`) or `SwipeTransferCard` |',
  '| Custom Gantt chart or draggable task timeline | `GanttBlock` (`@glaze/gantt-block`) |',
  '| Custom drag-to-reorder list wired to dnd-kit | `SortableList` (`@glaze/sortable-list`) or `SortableListBlock` |',
  '| Custom draggable, resizable, or minimizable tool window | `FloatingPanel` (`@glaze/floating-panel`) |',
  '| Custom floating bulk-selection bottom bar | `ActionBar` (`@glaze/action-bar`) |',
  '| Custom empty state / loading skeleton | `EmptyState` (`@glaze/empty-state`) / `Skeleton` (`@glaze/skeleton`) |',
  '| Custom click-to-edit inline title/cell | `InlineEdit` (`@glaze/inline-edit`) |',
  '| Custom password input with an eye button | `PasswordField` (`@glaze/password-field`) |',
  '| Custom search box inside a dropdown or menu | `SelectFilterProvider` (`@glaze/select`) / `MenuFilterProvider` (`@glaze/menu`) |',
  '| Custom always-visible selectable list | `Listbox` (`@glaze/listbox`) |',
  '| Custom hour / minute inputs or `<input type="time">` | `TimeField` (`@glaze/time-field`) |',
  '| Custom week, month, quarter, or year picker | `WeekPicker` (`@glaze/week-picker`), `MonthPicker` (`@glaze/month-picker`), `QuarterPicker` (`@glaze/quarter-picker`), `YearPicker` (`@glaze/year-picker`), each with an `XxxRangePicker`; put the calendar in the content part for a popup, or straight in the root to keep it on the page |',
  '| Custom phone input with a country or dial-code select | `PhoneField` (`@glaze/phone-field`) |',
  '| Custom card number, expiry, and CVC fields | `CreditCardField` (`@glaze/credit-card-field`) |',
  '| Custom grouped IBAN or bank account input | `IbanField` (`@glaze/iban-field`) |',
  '| Custom numeric parameter row that you drag to change | `ScrubSlider` (`@glaze/scrub-slider`) |',
  '| Custom color picker or `<input type="color">` | `ColorPicker` (`@glaze/color-picker`), or `ColorSwatch` for a fixed palette |',
  '| Custom emoji grid or search popup | `EmojiPicker` (`@glaze/emoji-picker`) |',
  '| Custom QR code, barcode, or Data Matrix image, or a remote QR API | `QrCode` (`@glaze/qr-code`), `Barcode` (`@glaze/barcode`), `MatrixCode` (`@glaze/matrix-code`) |',
  '| Custom 6-digit verification code inputs | `OTPField` (`@glaze/otp-field`) or `OtpVerifyCard` |',
  '| Custom @ mention, # reference, or / command popup in a textarea | `TriggerMenu` (`@glaze/trigger-menu`) |',
  '| Custom one-question-at-a-time survey or onboarding form | `Questionnaire` (`@glaze/questionnaire`) |',
  '| Custom drag-and-drop file uploader | `FileUpload` (`@glaze/file-upload`) or `FileDropzoneCard` |',
  '| Custom full-screen image viewer or photo gallery overlay | `Lightbox` (`@glaze/lightbox`) |',
  '| Custom slider with arrows and dots, or scroll-snap row | `Carousel` (`@glaze/carousel`) |',
  '| Custom fixed-ratio media box (`padding-top: 56.25%`) | `AspectRatio` (`@glaze/aspect-ratio`) |',
  '| Custom +N overflow for tags, filters, or paths | `OverflowList` (`@glaze/overflow-list`) |',
  '| Custom star rating widget | `Rating` (`@glaze/rating`) or `RatingCard` |',
  '| Custom status badge or category chip | `StatusPill` (5 statuses) / `HueTag` (9 pastel hues) |',
  '| Custom confetti or success celebration | `Confetti`, `ConfettiButton`, or `useConfetti` (`@glaze/confetti`) |',
  '| Custom WebGL or SVG globe with markers | `Globe` (`@glaze/globe`) or `GlobeVisitorsCard` |',
  '| Custom animated counter / rolling digits | `RollingNumber` (`@glaze/rolling-number`) |',
  '| Custom timeline or multi-step wizard bar | `Timeline` / `Stepper` or `EventTimelineCard` / `StepsCard` |',
  '| Custom AI thinking, tool call, approval, diff, or trace UI | `AiReasoning`, `AiToolCall`, `AiConfirmation`, `AiDiffReview`, `AiTraceWaterfall`, `AiGuardrail` |',
  '| Custom Markdown prose styling (`h2`/`p`/`ul`/`table`) | `<div className="typeset typeset-docs">` (`@glaze/typeset`) |',
  '| Custom light/dark theme switcher | `ThemeToggle` (`@glaze/theme-toggle`) + `@/lib/theme` |',
  '',
]
for (const group of SELECTION_GROUPS) {
  selectionGuideLines.push(`## ${en(group.enTitle, `SELECTION_GROUPS.${group.id}.enTitle`)}`)
  selectionGuideLines.push('')
  selectionGuideLines.push('| Component | Best For | Avoid / Pick Instead |')
  selectionGuideLines.push('| --- | --- | --- |')
  for (const item of group.items) {
    const meta = componentCatalogBySlug.get(item.slug)
    const itemEn = SELECTION_GROUPS_EN[group.id]?.items?.[item.slug]
    const where = `SELECTION_GROUPS_EN.${group.id}.${item.slug}`
    selectionGuideLines.push(
      `| [${meta.title}](/llms/components/${item.slug}.md) | ${en(itemEn?.bestFor, `${where}.bestFor`)} | ${en(itemEn?.avoidWhen, `${where}.avoidWhen`)} |`,
    )
  }
  selectionGuideLines.push('')
}
selectionGuideLines.push(
  '## Coming From shadcn/ui or Another Library',
  '',
  'Names that exist elsewhere but are called something else in Glaze. Anything not listed keeps its shadcn/ui name (`dialog`, `select`, `tabs`, `tooltip` …).',
  '',
  '| You are looking for | Use in Glaze | Note |',
  '| --- | --- | --- |',
  ...Object.entries(SHADCN_ALIASES).map(([name, entry]) => {
    const targets = [
      ...entry.use.map((slug) => `[\`${slug}\`](/llms/components/${slug}.md)`),
      ...(entry.registry ?? []).map((slug) => `\`@glaze/${slug}\``),
    ]
    return `| \`${name}\` | ${targets.join(', ')} | ${entry.note ?? ''} |`
  }),
  '',
)
selectionGuideLines.push(
  '## Keyboard & Reduced-Motion Runtime Contract',
  '',
  '| Surface | Keyboard Interaction | Reduced Motion & Live Region |',
  '| --- | --- | --- |',
  ...RUNTIME_CONTRACTS.map((c) => {
    const cEn = RUNTIME_CONTRACTS_EN[c.id]
    const where = `RUNTIME_CONTRACTS_EN.${c.id}`
    return `| ${en(cEn?.surface ?? c.enSurface, `${where}.surface`)} | ${en(cEn?.keyboard ?? c.enKeyboard, `${where}.keyboard`)} | ${en(cEn?.reducedMotion ?? c.enReducedMotion, `${where}.reducedMotion`)} |`
  }),
  '',
)
const selectionGuideMd = selectionGuideLines.join('\n')
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'selection-guide.md'), selectionGuideMd, 'utf8')

// Write cards.md
const cardsMdLines = [
  `# Glaze ${cardsApiList.length} Specialized Cards Catalog`,
  '',
  'One card of the Bento grid each. Install with `npx shadcn@latest add @glaze/<slug>` and import from `@/components/cards/<slug>`. The component name links to the card\'s page: a working example and every prop. `Sizes` lists the values `size` accepts; the letter in the code is the default.',
  '',
  '| Code | Component | Registry Name | Sizes | Domain | Slots / Structure |',
  '| --- | --- | --- | --- | --- | --- |',
]
for (const c of cardsApiList) {
  cardsMdLines.push(
    `| ${c.code} | [\`${c.componentName}\`](/llms/cards/${c.slug}.md) | \`@glaze/${c.slug}\` | ${sizeList(c.sizes)} | ${c.domain} | ${c.enName} — ${c.slotsEn} |`,
  )
}
cardsMdLines.push('')
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'cards.md'), cardsMdLines.join('\n'), 'utf8')

// Write blocks.md
const blocksMdLines = [
  `# Glaze ${blocksApiList.length} Reusable Business Blocks`,
  '',
  'A business section each, built from Glaze UI components and cards. Install with `npx shadcn@latest add @glaze/<slug>`; data goes in through props. The export name links to the block\'s page: usage, every prop and the data types.',
  '',
  '| Block | Export | Category | Registry CLI | Description |',
  '| --- | --- | --- | --- | --- |',
]
for (const b of blocksApiList) {
  blocksMdLines.push(
    `| ${b.enTitle} | [\`${b.exportName}\`](/llms/blocks/${b.slug}.md) | ${b.category} | \`npx shadcn@latest add @glaze/${b.slug}\` | ${b.descriptionEn} |`,
  )
}
blocksMdLines.push('')
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'blocks.md'), blocksMdLines.join('\n'), 'utf8')

// Write icons.md: names an agent can pass to <FeatureIcon>; badged variants follow one naming rule
const KUBAI_STYLES = [
  { label: 'layered', dir: '' },
  { label: 'duotone', dir: 'duotone/' },
  { label: 'line', dir: 'line/' },
]
const kubaiIcons = new Map()
const kubaiBadges = {}
for (const { label, dir } of KUBAI_STYLES) {
  const all = require(`kubai-icons/${dir}icons.json`)
  kubaiBadges[label] = [...new Set(all.filter((i) => i.badge).map((i) => i.badge))].sort()
  for (const i of all) {
    if (i.badge) continue
    const entry = kubaiIcons.get(i.name) ?? { name: i.name, category: i.category, styles: [] }
    entry.styles.push(label)
    kubaiIcons.set(i.name, entry)
  }
}
const badgeList = (label) => kubaiBadges[label].map((b) => `\`${b}\``).join(', ')
const iconsMdLines = [
  '# Glaze Icons',
  '',
  'Pick by the role the icon plays:',
  '',
  '| Role | Where | Size | Library | Wrapper |',
  '| --- | --- | --- | --- | --- |',
  '| UI icon | Buttons, inputs, menus, table actions, list rows, inline status | 14–20px | `@phosphor-icons/react` (Glaze source uses it); `lucide-react` or `@remixicon/react` when the project already does | none, or `<ItemIcon>` for a tinted box |',
  '| Feature icon | Card hero, app entry, empty and result states | 24px+ | `kubai-icons-react` | `<FeatureIcon>` |',
  '',
  'UI icons are single color and follow the text color; use one UI library per app. Kubai icons take one seed color and play a motion on hover; keep them out of controls and rows.',
  '',
  '## Kubai styles',
  '',
  'The import path picks the style. Use one style per page.',
  '',
  '| Style | Import path | Pick it for | `variant` |',
  '| --- | --- | --- | --- |',
  '| Layered (default) | `kubai-icons-react/icons/<name>` | Card heroes, empty and result states | `color` (default), `soft` |',
  '| Duotone | `kubai-icons-react/duotone/icons/<name>` | Many icons on one screen: feature lists, settings groups | none |',
  '| Line | `kubai-icons-react/line/icons/<name>` | Dense pages that need a lighter icon | `outline` (default), `line-duo`, `fill`, `solid-tint`; also `strokeWidth` (default 2) |',
  '',
  '```tsx',
  "import WalletIcon from 'kubai-icons-react/icons/wallet'",
  "import WalletLine from 'kubai-icons-react/line/icons/wallet'",
  "import { FeatureIcon } from '@/components/ui/feature-icon'",
  '',
  '<FeatureIcon hue="mint"><WalletIcon /></FeatureIcon>',
  '<FeatureIcon hue="mint"><WalletLine variant="line-duo" strokeWidth={1.5} /></FeatureIcon>',
  '```',
  '',
  `## Kubai icon names (${kubaiIcons.size})`,
  '',
  'Names are grouped by the styles they come in; importing a name in another style fails.',
  '',
  'Many names also exist with a badge as `<name>-<badge>`:',
  '',
  ...KUBAI_STYLES.map(({ label }) => `- ${label}: ${badgeList(label)}`),
  '',
]
for (const cat of require('kubai-icons/categories.json')) {
  const list = [...kubaiIcons.values()].filter((i) => i.category === cat.id)
  if (!list.length) continue
  const groups = Map.groupBy(list, (i) =>
    i.styles.length === KUBAI_STYLES.length ? 'All styles' : `Only ${i.styles.join(' and ')}`,
  )
  iconsMdLines.push(`### ${cat.en}`, '')
  for (const [label, names] of [...groups].sort((a, b) => b[1][0].styles.length - a[1][0].styles.length)) {
    iconsMdLines.push(`- ${label}: ${names.map((i) => `\`${i.name}\``).join(' · ')}`)
  }
  iconsMdLines.push('')
}
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'icons.md'), iconsMdLines.join('\n'), 'utf8')

// Write pages.md
const pagesMdLines = [
  `# Glaze ${pagesApiList.length} Full Application Pages`,
  '',
  'Whole screens. A page is a template: install it, then edit the file. The export name links to the page\'s own page: what it is built from and how to use it.',
  '',
  '| # | Title | Category | Color Mode / Palette | Standalone Route | Registry CLI | Description |',
  '| --- | --- | --- | --- | --- | --- | --- |',
]
for (const p of pagesApiList) {
  const paletteLabel = `${p.colorMode ?? 'restrained'} / \`${p.palette ?? 'monochrome-pro'}\``
  pagesMdLines.push(
    `| ${p.index} | ${p.enTitle} ([\`${p.exportName}\`](/llms/pages/${p.slug}.md)) | ${p.category} | ${paletteLabel} | \`/view/pages/${p.slug}\` | \`npx shadcn@latest add @glaze/${p.registryName}\` | ${p.descriptionEn} |`,
  )
}
pagesMdLines.push('')
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'pages.md'), pagesMdLines.join('\n'), 'utf8')

// One page per card, block and page: install, usage, props, what it is built from
const itemDocCtx = { base: REGISTRY_BASE_URL, propDesc: propDescEn }
for (const card of cardsApiList) {
  fs.writeFileSync(
    path.join(PUBLIC_LLMS_DIR, 'cards', `${card.slug}.md`),
    renderCardDoc({ ...card, ...itemDocData.cards[card.slug] }, itemDocCtx),
    'utf8',
  )
}
for (const block of blocksApiList) {
  fs.writeFileSync(
    path.join(PUBLIC_LLMS_DIR, 'blocks', `${block.slug}.md`),
    renderBlockDoc({ ...block, ...itemDocData.blocks[block.slug] }, itemDocCtx),
    'utf8',
  )
}
for (const page of pagesApiList) {
  fs.writeFileSync(
    path.join(PUBLIC_LLMS_DIR, 'pages', `${page.slug}.md`),
    renderPageDoc({ ...page, ...itemDocData.pages[page.slug] }, itemDocCtx),
    'utf8',
  )
}

// Write rules.md: the rules a script checks, from scripts/rules/rules.mjs
const rulesMd = renderRulesDoc({ rules: RULES, base: REGISTRY_BASE_URL })
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'rules.md'), rulesMd, 'utf8')

// Write color-recipes.md (Multi-tone Bento palette system for AI Agents)
const colorRecipesMd = `# Glaze Multi-Tone Bento Color Recipes for AI Agents

> Glaze's signature look combines crisp \`white\` tiles, 9 luminous pastel hues, and 4 deep anchor tiles. Do NOT invent random rainbow palettes — pick a **Color Mode**, select one of the **6 curated palettes** from \`BENTO_PALETTES\` in \`@/lib/tokens\`, and follow the role and spatial rules below.

## 1. Choose a Color Mode by Product Domain

| Mode | White Share | Pastel Tiles | Deep Anchor Tiles | Best For |
| --- | --- | --- | --- | --- |
| \`restrained\` | ~70% | \`accent\` only (~20%) | 1–2 (\`ink\` or matching \`*-dark\`) | Finance terminals, enterprise admin, cloud ops, audit & settings |
| \`harmonious\` | ~55% | 2–3 analogous hues (~30–35%) | 1 matching \`*-dark\` | AI studios, engineering workspaces, SaaS analytics, creative tools |
| \`expressive\` | ~40–45% | 3 coordinated pastel hues (~45–50%) | 1 (\`ink\` or \`aqua-dark\`) | Personal life OS, smart home consoles, creator hubs, Bento landing showcases |

## 2. Six Curated Palettes (\`BENTO_PALETTES\` in \`@/lib/tokens\`)

| Palette ID | Mode | Root Accent Class | Coordinated Pastel Tones | Hero Deep Tone | White Share | Target Scenarios |
| --- | --- | --- | --- | --- | --- | --- |
| \`monochrome-pro\` | \`restrained\` | \`glaze-accent-periwinkle\` (or any hue) | \`accent\` | \`ink\` | 70% | Finance terminals, enterprise admin, cloud observability, settings |
| \`mineral-cool\` | \`harmonious\` | \`glaze-accent-sky\` | \`sky\`, \`aqua\`, \`periwinkle\` | \`sky-dark\` | 55% | DevOps consoles, homelab dashboards, analytics, technical productivity |
| \`glaze-studio\` | \`harmonious\` | \`glaze-accent-lilac\` | \`lilac\`, \`periwinkle\`, \`sky\` | \`lilac-dark\` | 55% | AI studios, engineering workspaces, creative SaaS, product showcases |
| \`botanical\` | \`expressive\` | \`glaze-accent-aqua\` | \`mint\`, \`aqua\`, \`lemon\` | \`aqua-dark\` | 40% | Smart home consoles, solar & energy monitoring, health & wellness |
| \`warm-editorial\` | \`expressive\` | \`glaze-accent-coral\` | \`peach\`, \`lemon\`, \`rose\` | \`ink\` | 40% | Creator hubs, social profiles, lifestyle apps, editorial landing pages |
| \`pastel-bento\` | \`expressive\` | \`glaze-accent-periwinkle\` | \`sky\`, \`peach\`, \`mint\` | \`ink\` | 40% | Personal life OS, multi-topic daily dashboards, expressive Bento portfolios |

## 3. Assign Card Tones by Semantic Role

| Card Role | Typical Sizes | Tone Assignment | Why |
| --- | --- | --- | --- |
| **Hero / Primary Anchor** | \`W\`, \`L\`, \`F\` (1–2 per page) | \`palette.hero\` (\`ink\`, \`sky-dark\`, \`lilac-dark\`, \`aqua-dark\`) | Grounds the grid with high contrast and clear visual entry |
| **Dense Information** (tables, forms, long lists, chats, multi-series charts) | \`L\`, \`T\`, \`F\`, \`W\` | **Always \`white\`** | Preserves scanability and prevents visual fatigue |
| **Highlight / Feature Tiles** (single KPI, weather, habit, toggle, countdown, note, quick action) | \`S\`, \`W\` | Cycle through \`palette.tones\` | Delivers Glaze's multi-tone Bento rhythm |
| **True Alert / Risk Banner** | \`W\`, \`S\` | \`coral\` (error) or \`peach\` (warning) | Reserved for real status attention; avoid decorative \`coral\`/\`mint\` in ops or finance screens so status and market trends stay unambiguous |

### Optional Semantic Affinity Hints (for Expressive / Harmonious Modes)
- Weather, network, travel, info → \`sky\` / \`aqua\`
- Health, battery, savings, eco, security armed → \`mint\` / \`aqua\`
- Focus, study, AI, creative, calendar → \`lilac\` / \`periwinkle\`
- Lighting, notes, ratings, sunny forecast → \`lemon\`
- Climate/warmth, daily date, streak, social highlights → \`peach\` / \`rose\` / \`coral\`

## 4. Four Spatial & Composition Rules (Prevent Visual Clutter)

1. **Area-Inverse Saturation**: Put pastel tones on smaller tiles (\`S\` 1×1, \`W\` 2×1); keep large tiles (\`L\` 2×2, \`T\` 1×2 dense lists, \`F\` full-width tables) on \`white\`. The winning rhythm is **calm white anchors + crisp pastel accents**.
2. **No Adjacent Same-Tone Touching**: In the 4-column \`<Grid>\`, avoid placing two tiles with the same pastel \`tone\` next to each other horizontally or vertically. Never place two deep tiles adjacent — limit deep tiles to 1–2 per page and separate them diagonally or across sections.
3. **White Breathing Floor**: Even in \`expressive\` mode, keep at least **40% \`white\` tiles** and never pack an entire 4-column row with dark tiles.
4. **Inner-Card Restraint**: Inside a pastel or deep \`<Tile>\`, never stack unrelated saturated \`HueTag\` clusters or \`DATAVIZ_PALETTES.categorical\` rainbows. Use \`glaze-glass-60\` / \`glass(0.6)\` for inner blocks and let text/charts inherit \`useTileTheme()\`.

## 5. Usage in Code

\`\`\`tsx
import { BENTO_PALETTES, pickBentoTone } from '@/lib/tokens'

const palette = BENTO_PALETTES['pastel-bento']

export function DailyDashboard() {
  return (
    <div className={\`\${palette.accentClass} flex flex-col gap-8\`}>
      <Grid>
        <MiniCalendarDayCard tone={pickBentoTone(palette.id, 'highlight', 1)} />
        <ClockCard tone={pickBentoTone(palette.id, 'dense')} />
        <WaterIntakeCard tone={pickBentoTone(palette.id, 'highlight', 0)} />
        <HealthPulseCard tone={pickBentoTone(palette.id, 'highlight', 2)} />
        <FlightRouteCard tone={palette.hero} />
        <ChecklistCard tone="white" />
      </Grid>
    </div>
  )
}
\`\`\`

## 6. Live Benchmark References in This Registry

- **Expressive (\`pastel-bento\`)**: \`PersonalOsDemoPage\` (\`@glaze/page-personal-os\`, \`/view/pages/personal-os\`)
- **Expressive (\`botanical\`)**: \`SmartHomeDemoPage\` (\`@glaze/page-smart-home\`, \`/view/pages/smart-home\`)
- **Harmonious (\`glaze-studio\`)**: \`WorkspaceDemoPage\` (\`@glaze/page-workspace\`, \`/view/pages/workspace\`)
- **Expressive Showcase Block**: \`SocialLandingShowcaseBlock\` (\`@glaze/social-landing-showcase-block\`, \`/view/blocks/social-landing-showcase-block\`)
- **Restrained (\`monochrome-pro\`)**: \`CloudOpsDemoPage\` (\`@glaze/page-cloud-ops\`), \`StockTerminalPage\` (\`@glaze/page-stock-terminal\`), \`AdminShellDemoPage\` (\`@glaze/page-admin-shell\`)
`
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'color-recipes.md'), colorRecipesMd, 'utf8')

// Write catalog-compact.md (All 4 layers in a single token-efficient index for AI Agents)
const compactLines = [
  `# Glaze Compact Catalog (${pagesApiList.length} Pages · ${blocksApiList.length} Blocks · ${cardsApiList.length} Cards · ${COMPONENTS_CATALOG.length} UI)`,
  '',
  '> Single-file top-down lookup index. Check in order: **Pages -> Blocks -> Cards -> UI**. Install any slug with `npx shadcn@latest add @glaze/<slug>`.',
  '> Imports: `@/components/pages/<file>` | `@/components/blocks/<slug>` | `@/components/cards/<slug>` | `@/components/ui/<slug>`.',
  '> Before using an item, read its page (example and every prop): `/llms/pages/<slug>.md` (the slug without `page-`) | `/llms/blocks/<slug>.md` | `/llms/cards/<slug>.md` | `/llms/components/<slug>.md`.',
  '',
  `## 1. Pages (${pagesApiList.length})`,
  '',
]
for (const p of pagesApiList) {
  compactLines.push(
    `- \`${p.registryName}\` (\`${p.exportName}\`, ${p.category}, ${p.colorMode ?? 'restrained'}/${p.palette ?? 'monochrome-pro'}): ${p.descriptionEn}`,
  )
}
compactLines.push('', `## 2. Blocks (${blocksApiList.length})`, '')
for (const cat of BLOCK_CATEGORIES) {
  const list = blocksApiList.filter((b) => b.category === cat.id)
  if (!list.length) continue
  compactLines.push(`### Blocks — ${en(cat.en, `BLOCK_CATEGORIES.${cat.id}.en`)}`)
  for (const b of list) {
    compactLines.push(`- \`${b.slug}\` (\`${b.exportName}\`): ${b.descriptionEn}`)
  }
  compactLines.push('')
}
compactLines.push(`## 3. Cards (${cardsApiList.length})`, '')
for (const dom of CARD_DOMAIN_CATEGORIES) {
  const list = cardsApiList.filter((c) => c.domain === dom.id)
  if (!list.length) continue
  compactLines.push(`### Cards — ${en(dom.en, `CARD_DOMAIN_CATEGORIES.${dom.id}.en`)}`)
  for (const c of list) {
    compactLines.push(`- \`${c.slug}\` (${c.code} ${sizeList(c.sizes)}, \`${c.componentName}\`): ${c.enName} — ${c.slotsEn}`)
  }
  compactLines.push('')
}
compactLines.push(`## 4. UI Components (${COMPONENTS_CATALOG.length})`, '')
for (const cat of COMPONENT_CATEGORIES) {
  const list = COMPONENTS_CATALOG.filter((c) => c.category === cat.id)
  if (!list.length) continue
  compactLines.push(`### UI — ${en(cat.en, `COMPONENT_CATEGORIES.${cat.id}.en`)}`)
  for (const c of list) {
    compactLines.push(`- \`${c.slug}\` (\`${c.title}\`): ${componentEn(componentsApiMap[c.slug]).description}`)
  }
  compactLines.push('')
}
const catalogCompactMd = compactLines.join('\n')
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'catalog-compact.md'), catalogCompactMd, 'utf8')

// Write catalog-index.json (Lightweight structured index with semantic keywords)
const DOMAIN_SYNONYMS = {
  auth: ['login', 'signin', 'signup', 'onboarding', 'otp', 'passkey', 'session', 'security'],
  dashboard: ['kpi', 'analytics', 'metrics', 'overview', 'crud', 'report', 'cohort', 'search'],
  commerce: ['pricing', 'billing', 'subscription', 'checkout', 'payment', 'order', 'shipment', 'tracking', 'invoice', 'catalog'],
  settings: ['account', 'team', 'rbac', 'roles', 'permissions', 'audit', 'apikey', 'webhook', 'integrations'],
  workspace: ['kanban', 'task', 'approval', 'calendar', 'booking', 'roadmap', 'schedule', 'inbox', 'notifications', 'files', 'poll', 'checklist'],
  ai: ['llm', 'agent', 'chat', 'prompt', 'rag', 'reasoning', 'trace', 'guardrail', 'diff', 'artifact', 'voice', 'eval'],
  ops: ['devops', 'monitoring', 'observability', 'server', 'deploy', 'cicd', 'incident', 'oncall', 'log', 'ssl', 'topology', 'uptime'],
  finance: ['stock', 'trading', 'portfolio', 'wealth', 'market', 'fx', 'currency', 'pnl', 'bank', 'savings'],
  social: ['creator', 'profile', 'follower', 'community', 'feed', 'newsletter', 'landing', 'showcase', 'qr'],
  metrics: ['kpi', 'score', 'progress', 'ring', 'gauge', 'sparkline', 'nps', 'compare', 'distribution'],
  charts: ['dataviz', 'graph', 'trend', 'area', 'line', 'bar', 'heatmap', 'funnel', 'bullet', 'experiment'],
  controls: ['switch', 'toggle', 'slider', 'shortcut', 'command', 'upload', 'launcher', 'hold', 'confirm'],
  life: ['smart-home', 'weather', 'energy', 'solar', 'habit', 'pomodoro', 'flight', 'media', 'health', 'clock', 'countdown'],
  app: ['shell', 'admin', 'crm', 'mail', 'settings', 'auth'],
  layout: ['grid', 'tile', 'card', 'container', 'spacing', 'scroll', 'split'],
  actions: ['button', 'click', 'toolbar', 'bulk', 'confirm', 'theme'],
  labels: ['badge', 'tag', 'status', 'icon', 'avatar', 'shortcut'],
  inputs: ['input', 'field', 'form', 'validation', 'upload', 'otp', 'password', 'inline-edit'],
  selection: ['select', 'choice', 'checkbox', 'radio', 'switch', 'autocomplete', 'rating', 'color'],
  datetime: ['date', 'time', 'calendar', 'range', 'picker', 'schedule'],
  navigation: ['tabs', 'sidebar', 'breadcrumb', 'pagination', 'stepper', 'menu', 'command'],
  overlays: ['modal', 'dialog', 'drawer', 'popover', 'tooltip', 'popup'],
  feedback: ['alert', 'toast', 'notification', 'progress', 'loading', 'empty'],
  data: ['table', 'datatable', 'list', 'tree', 'timeline', 'accordion', 'json', 'code'],
  topology: ['graph', 'architecture', 'network', 'node', 'edge', 'diagram'],
}
// Every name the alias table points at has to exist: a UI component under `use`, any registry item under `registry`
{
  const itemNames = new Set(registryItems.map((item) => item.name))
  const problems = []
  for (const [name, entry] of Object.entries(SHADCN_ALIASES)) {
    if (!Array.isArray(entry.use)) problems.push(`"${name}": "use" must be a list of UI component slugs (may be empty)`)
    for (const slug of entry.use ?? []) if (!componentCatalogBySlug.has(slug)) problems.push(`"${name}": "${slug}" is not a UI component`)
    for (const slug of entry.registry ?? []) if (!itemNames.has(slug)) problems.push(`"${name}": "@glaze/${slug}" is not a registry item`)
    if (!(entry.use ?? []).length && !(entry.registry ?? []).length) problems.push(`"${name}": points at nothing`)
    if (componentCatalogBySlug.has(name)) problems.push(`"${name}": Glaze has a component with this name, so it needs no alias`)
  }
  if (problems.length) throw new Error(`scripts/catalog/shadcn-aliases.json:\n  ${problems.join('\n  ')}`)
}
// Words an agent may search by that are not already in the slug or summary: the category, its
// synonyms, and other libraries' names for the same thing
const aliasNamesBySlug = new Map()
for (const [name, entry] of Object.entries(SHADCN_ALIASES)) {
  for (const slug of [...entry.use, ...(entry.registry ?? [])]) {
    aliasNamesBySlug.set(slug, [...(aliasNamesBySlug.get(slug) ?? []), name])
  }
}
function buildKeywords(slug, category) {
  const tokens = new Set(slug.split('-').filter((t) => t.length > 1))
  if (category) tokens.add(category)
  for (const syn of DOMAIN_SYNONYMS[category] ?? []) tokens.add(syn)
  for (const name of aliasNamesBySlug.get(slug) ?? []) tokens.add(name)
  return [...tokens]
}
const docUrl = (layer, slug) => `${REGISTRY_BASE_URL}/llms/${layer}/${slug}.md`

const catalogIndexJson = {
  name: SITE_META.name,
  registryBaseUrl: `${REGISTRY_BASE_URL}/r/{name}.json`,
  counts: {
    pages: pagesApiList.length,
    blocks: blocksApiList.length,
    cards: cardsApiList.length,
    ui: COMPONENTS_CATALOG.length,
  },
  lookupOrder: ['page', 'block', 'card', 'ui'],
  docs: {
    page: docUrl('pages', '{slug}'),
    block: docUrl('blocks', '{slug}'),
    card: docUrl('cards', '{slug}'),
    ui: docUrl('components', '{slug}'),
    rules: `${REGISTRY_BASE_URL}/llms/rules.md`,
  },
  // Names from shadcn/ui and other libraries → what to use in Glaze
  aliases: SHADCN_ALIASES,
  palettes: [
    { id: 'monochrome-pro', mode: 'restrained', accent: 'periwinkle', hero: 'ink', tones: ['accent'], whiteShare: 70 },
    { id: 'mineral-cool', mode: 'harmonious', accent: 'sky', hero: 'sky-dark', tones: ['sky', 'aqua', 'periwinkle'], whiteShare: 55 },
    { id: 'glaze-studio', mode: 'harmonious', accent: 'lilac', hero: 'lilac-dark', tones: ['lilac', 'periwinkle', 'sky', 'peach'], whiteShare: 55 },
    { id: 'botanical', mode: 'expressive', accent: 'aqua', hero: 'aqua-dark', tones: ['mint', 'aqua', 'lemon', 'peach'], whiteShare: 40 },
    { id: 'warm-editorial', mode: 'expressive', accent: 'coral', hero: 'ink', tones: ['peach', 'lemon', 'rose', 'coral'], whiteShare: 40 },
    { id: 'pastel-bento', mode: 'expressive', accent: 'periwinkle', hero: 'ink', tones: ['sky', 'peach', 'mint', 'lilac', 'lemon'], whiteShare: 35 },
  ],
  items: [
    ...pagesApiList.map((p) => ({
      layer: 'page',
      slug: p.slug,
      registryName: p.registryName,
      exportName: p.exportName,
      category: p.category,
      colorMode: p.colorMode ?? 'restrained',
      palette: p.palette ?? 'monochrome-pro',
      summary: `${p.enTitle} — ${p.descriptionEn}`,
      keywords: buildKeywords(p.slug, p.category),
      doc: docUrl('pages', p.slug),
    })),
    ...blocksApiList.map((b) => ({
      layer: 'block',
      slug: b.slug,
      registryName: b.slug,
      exportName: b.exportName,
      category: b.category,
      summary: `${b.enTitle} — ${b.descriptionEn}`,
      keywords: buildKeywords(b.slug, b.category),
      doc: docUrl('blocks', b.slug),
    })),
    ...cardsApiList.map((c) => ({
      layer: 'card',
      slug: c.slug,
      registryName: c.slug,
      exportName: c.componentName,
      code: c.code,
      sizes: c.sizes,
      category: c.domain,
      summary: `${c.enName} — ${c.slotsEn}`,
      keywords: buildKeywords(c.slug, c.domain),
      doc: docUrl('cards', c.slug),
    })),
    ...COMPONENTS_CATALOG.map((c) => {
      const desc = componentEn(componentsApiMap[c.slug]).description
      return {
        layer: 'ui',
        slug: c.slug,
        registryName: c.slug,
        exportName: c.title,
        category: c.category,
        summary: desc,
        keywords: buildKeywords(c.slug, c.category),
        doc: docUrl('components', c.slug),
      }
    }),
  ],
}
fs.writeFileSync(
  path.join(PUBLIC_LLMS_DIR, 'catalog-index.json'),
  JSON.stringify(catalogIndexJson, null, 2) + '\n',
  'utf8',
)

// The Agent Skill is generated too: SKILL.md, its search script and the bundled references
const SKILL_DIR = path.join(ROOT, 'skills/glaze-ui')
cleanDir(SKILL_REFS_DIR)
ensureDir(path.join(SKILL_DIR, 'scripts'))
const countCategory = (id) => COMPONENTS_CATALOG.filter((c) => c.category === id).length
fs.writeFileSync(
  path.join(SKILL_DIR, 'SKILL.md'),
  renderSkill({
    counts: COUNTS,
    base: REGISTRY_BASE_URL,
    rules: RULES,
    charts: countCategory('charts'),
    ai: countCategory('ai'),
    topology: countCategory('topology'),
  }),
  'utf8',
)
fs.writeFileSync(path.join(SKILL_DIR, 'scripts/search.mjs'), SKILL_SEARCH_SCRIPT, 'utf8')
fs.writeFileSync(path.join(SKILL_REFS_DIR, 'catalog-index.json'), JSON.stringify(catalogIndexJson, null, 2) + '\n', 'utf8')
fs.writeFileSync(path.join(SKILL_REFS_DIR, 'catalog-compact.md'), catalogCompactMd, 'utf8')
fs.writeFileSync(path.join(SKILL_REFS_DIR, 'selection-guide.md'), selectionGuideMd, 'utf8')
fs.writeFileSync(path.join(SKILL_REFS_DIR, 'color-recipes.md'), colorRecipesMd, 'utf8')
fs.writeFileSync(path.join(SKILL_REFS_DIR, 'foundations.md'), foundationsMd, 'utf8')
fs.writeFileSync(path.join(SKILL_REFS_DIR, 'rules.md'), rulesMd, 'utf8')

// Write public/llms.txt (llmstxt.org standard)
const llmsTxtLines = [
  `# ${SITE_META.name} Design System`,
  '',
  `> ${en(SITE_META.taglineEn, 'SITE_META.taglineEn')}. ${COMPONENTS_CATALOG.length} single-file UI components, ${cardsApiList.length} specialized Bento cards, ${blocksApiList.length} reusable business blocks, and ${pagesApiList.length} full application pages published as a shadcn Registry.`,
  '',
  '## Quick CLI Reference',
  '',
  `- Repository: ${SITE_META.repository}`,
  `- Agent Skill (recommended — bundles compact catalog & color recipes locally): \`npx skills add pengtikui/glaze-ui\``,
  `- Registry URL Template: \`${REGISTRY_BASE_URL}/r/{name}.json\``,
  `- Registry Manifest: \`${REGISTRY_BASE_URL}/r/registry.json\``,
  `- Compact All-in-One Catalog (Pages -> Blocks -> Cards -> UI): \`${REGISTRY_BASE_URL}/llms/catalog-compact.md\``,
  `- Structured JSON Catalog Index: \`${REGISTRY_BASE_URL}/llms/catalog-index.json\``,
  `- Full Consolidated AI Reference: \`${REGISTRY_BASE_URL}/llms-full.txt\``,
  '- Install Base Theme & Tokens: `npx shadcn@latest add @glaze/style`',
  '- Install Any Component, Card, Block, or Page: `npx shadcn@latest add @glaze/<name>`',
  '- Rules File and Checker for Coding Agents: `npx shadcn@latest add @glaze/agent-rules` (adds `GLAZE.md` and `scripts/glaze-check.mjs`)',
  `- One Page per Item (example + every prop): \`${REGISTRY_BASE_URL}/llms/{components|cards|blocks|pages}/<slug>.md\``,
  '',
  '## Core Documentation',
  '',
  `- [Compact Catalog — All 4 Layers](/llms/catalog-compact.md): **Start here.** Single-file index of all ${pagesApiList.length} Pages, ${blocksApiList.length} Blocks, ${cardsApiList.length} Cards, and ${COMPONENTS_CATALOG.length} UI Components in top-down lookup order.`,
  '- [Structured Catalog Index (JSON)](/llms/catalog-index.json): Lightweight machine-readable index with layers, sizes, domains, keywords, and Bento palettes.',
  '- [Multi-Tone Bento Color Recipes](/llms/color-recipes.md): 3 Color Modes (`restrained` / `harmonious` / `expressive`), 6 curated `BENTO_PALETTES`, semantic role mapping, and spatial composition rules.',
  '- [Getting Started & Registry Setup](/llms/getting-started.md): Configure `components.json`, install `@glaze/style`, and wrap providers.',
  '- [Design Foundations & Strict Rules](/llms/foundations.md): Canvas, shadowless cards, radius tiers and pill controls, type scale, accent & Bento color modes, class-driven dark mode, 4-col dense grid, Base UI v1.10 conventions, Typeset for rendered Markdown / AI output, CSS-first motion & accessibility rules.',
  '- [Component Selection Guide & Keyboard Contract](/llms/selection-guide.md): Top-down lookup protocol, intent-to-asset routing, anti-reinvention table, similar component comparisons, plus keyboard & reduced-motion guarantees.',
  `- [${cardsApiList.length} Specialized Cards Catalog](/llms/cards.md): Complete index of S/W/T/L/F Bento cards, each linked to its own page.`,
  `- [${blocksApiList.length} Reusable Business Blocks](/llms/blocks.md): Business sections that take data through props, each linked to its own page.`,
  '- [Icons](/llms/icons.md): Which icon library to use where, and every Kubai icon name for `<FeatureIcon>` (`/icons`).',
  '- [Rules a Script Checks](/llms/rules.md): The common mistakes as checkable rules, each with a wrong and a right line, and the command that checks them.',
  `- [${pagesApiList.length} Full Application Pages](/llms/pages.md): Whole-screen templates with their color mode and palette, each linked to its own page.`,
  '',
]

for (const cat of COMPONENT_CATEGORIES) {
  llmsTxtLines.push(`## Components — ${en(cat.en, `COMPONENT_CATEGORIES.${cat.id}.en`)}`)
  llmsTxtLines.push('')
  for (const c of COMPONENTS_CATALOG.filter((x) => x.category === cat.id)) {
    llmsTxtLines.push(`- [${c.title}](/llms/components/${c.slug}.md): ${componentEn(componentsApiMap[c.slug]).description}`)
  }
  llmsTxtLines.push('')
}
fs.writeFileSync(path.join(ROOT, 'public/llms.txt'), llmsTxtLines.join('\n'), 'utf8')

// Write public/llms-full.txt (complete single-file context for AI Agents)
const llmsFullParts = [
  `# ${SITE_META.name} — Complete AI Agent Reference (llms-full.txt)`,
  '',
  gettingStartedMd,
  '---',
  '',
  foundationsMd,
  '---',
  '',
  colorRecipesMd,
  '---',
  '',
  selectionGuideMd,
  '---',
  '',
  rulesMd,
  '---',
  '',
  pagesMdLines.join('\n'),
  '---',
  '',
  blocksMdLines.join('\n'),
  '---',
  '',
  cardsMdLines.join('\n'),
  '---',
  '',
  `# UI Components API Reference (${COMPONENTS_CATALOG.length} Components)`,
  '',
]
for (const meta of COMPONENTS_CATALOG) {
  const comp = componentsApiMap[meta.slug]
  const E = componentEn(comp)
  const lines = []
  lines.push(`## ${comp.title} — \`@glaze/${comp.slug}\``)
  lines.push('')
  lines.push(E.description)
  lines.push(`- Install: \`npx shadcn@latest add @glaze/${comp.slug}\``)
  lines.push(...demoPhotoNote(componentExamples[comp.slug][0].code))
  lines.push(`- Import: \`import { ${comp.api.exportedComponents.join(', ') || comp.title} } from '@/components/ui/${comp.slug}'\``)
  if (comp.baseUiUrl) lines.push(`- Base UI: \`${comp.baseUiPackage}\` (${comp.baseUiUrl})`)
  if (comp.registryDependencies.length) {
    lines.push(`- Registry Deps: ${comp.registryDependencies.join(', ')}`)
  }
  if (E.whenToUse.length) {
    lines.push(`- When to use: ${E.whenToUse.join('; ')}`)
  }
  if (E.alternatives.length) {
    lines.push(`- Alternatives: ${E.alternatives.map((a) => `${a.title} (${a.when})`).join('; ')}`)
  }
  if (E.keys.length) {
    lines.push(`- Keys: ${E.keys.map((k) => `\`${k.key}\` ${k.desc}`).join(' · ')}`)
  }
  lines.push('', '```tsx', componentExamples[comp.slug][0].code, '```')
  for (const sec of comp.api.sections) {
    const links = (sec.inherits ?? []).map((link) => inheritLink(link, REGISTRY_BASE_URL))
    if (sec.props.length === 0 && links.length) {
      lines.push(`\n**${sec.name}** takes the props of ${links.join(', ')}.`)
    }
    if (sec.props.length > 0) {
      lines.push(`\n**${sec.name} Props**${links.length ? ` (plus those of ${links.join(', ')})` : ''}**:**`)
      for (const p of sec.props) {
        const req = p.required ? ' (required)' : ''
        const def = p.defaultValue ? ` = \`${p.defaultValue.replace(/\s+/g, ' ')}\`` : ''
        const descEn = propDescEn(p, `${comp.slug}/${sec.name}`)
        const desc = descEn ? ` — ${descEn}` : ''
        lines.push(`- \`${p.name}: ${p.type}\`${def}${req}${desc}`)
      }
    }
  }
  if (E.dataAttributes.length) {
    lines.push(`\n**Data Attributes:** ${E.dataAttributes.map((d) => `\`${d.attr}\` (${d.desc})`).join(', ')}`)
  }
  lines.push('')
  llmsFullParts.push(lines.join('\n'))
}
fs.writeFileSync(path.join(ROOT, 'public/llms-full.txt'), llmsFullParts.join('\n'), 'utf8')

// Links: the docs are read from the registry host (GitHub Raw), where a root-relative `/llms/…`
// would point at the wrong place. Make every link and quoted path to /llms and /r absolute.
const walkFiles = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walkFiles(path.join(dir, entry.name)) : [path.join(dir, entry.name)],
  )
const agentTextFiles = [
  path.join(ROOT, 'public/llms.txt'),
  path.join(ROOT, 'public/llms-full.txt'),
  ...walkFiles(PUBLIC_LLMS_DIR).filter((f) => f.endsWith('.md')),
  ...walkFiles(path.join(ROOT, 'skills/glaze-ui')).filter((f) => f.endsWith('.md')),
  path.join(ROOT, agentRulesPath),
]
for (const file of agentTextFiles) {
  const text = fs.readFileSync(file, 'utf8')
  const fixed = text.replace(/(\]\(|`|: )\/(llms|r)\//g, `$1${REGISTRY_BASE_URL}/$2/`)
  if (fixed !== text) fs.writeFileSync(file, fixed, 'utf8')
}

// Guard: everything agents read is English, code included. Chinese may only appear where a
// dictionary keeps it on purpose (language names) or inside a regular expression.
{
  const offenders = []
  for (const item of registryItems) {
    for (const field of ['title', 'description']) {
      if (CJK.test(item[field] ?? '')) offenders.push(`registry item ${item.name}.${field}: ${item[field]}`)
    }
  }
  const proseOf = (md) => md.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '')
  for (const file of agentTextFiles) {
    proseOf(fs.readFileSync(file, 'utf8'))
      .split('\n')
      .forEach((line, i) => {
        if (CJK.test(line)) offenders.push(`${path.relative(ROOT, file)}:${i + 1}: ${line.trim().slice(0, 120)}`)
      })
  }
  // Hand-written tables and prose name items by slug (`status-card`, `@glaze/style`) or by component
  // (`StatusCard`). A renamed or deleted item must not live on there.
  const itemSlugs = new Set(registryItems.map((item) => item.name))
  const knownSlugs = new Set([...itemSlugs, ...Object.keys(SHADCN_ALIASES)])
  const itemExports = new Set([
    ...cardsApiList.map((c) => c.componentName),
    ...BLOCKS_CATALOG.map((b) => b.exportName),
    ...COMPONENTS_CATALOG.flatMap((c) => [c.title, ...c.parts]),
  ])
  for (const file of agentTextFiles) {
    if (file.endsWith('icons.md')) continue // icon names such as `credit-card`
    fs.readFileSync(file, 'utf8')
      .replace(/```[\s\S]*?```/g, (code) => code.replace(/[^\n]/g, ''))
      .split('\n')
      .forEach((line, i) => {
        const names = [
          ...[...line.matchAll(/@glaze\/([a-z][a-z0-9-]*[a-z0-9])(?![\w<{-])/g)].map((m) => [m[1], itemSlugs]),
          ...[...line.matchAll(/`([a-z][a-z0-9-]*-(?:card|block))`/g)].map((m) => [m[1], knownSlugs]),
          ...[...line.matchAll(/`<?([A-Z][A-Za-z0-9]*(?:Card|Block))\b[^`]*`/g)].map((m) => [m[1], itemExports]),
        ]
        for (const [name, allowed] of names) {
          if (!allowed.has(name)) offenders.push(`${path.relative(ROOT, file)}:${i + 1}: "${name}" is not a registry item`)
        }
      })
  }
  // The routing table also names UI components, by bare slug
  for (const line of selectionGuideLines.slice(selectionGuideLines.indexOf(ROUTING_HEADING), selectionGuideLines.indexOf(REINVENT_HEADING))) {
    for (const m of line.matchAll(/`([a-z][a-z0-9-]*)`/g)) {
      if (!itemSlugs.has(m[1])) offenders.push(`scripts/build-registry.mjs, "${ROUTING_HEADING.slice(3)}": "${m[1]}" is not a registry item`)
    }
  }
  // Links between the docs must resolve to a file this build wrote
  const known = new Set([
    ...agentTextFiles.map((f) => path.relative(path.join(ROOT, 'public'), f)),
    'llms/catalog-index.json',
    ...registryItems.map((item) => `r/${item.name}.json`),
    'r/registry.json',
  ])
  const linkRe = new RegExp(`${REGISTRY_BASE_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/((?:llms|r)/[\\w./-]+?\\.(?:md|json|txt))`, 'g')
  for (const file of agentTextFiles) {
    for (const m of fs.readFileSync(file, 'utf8').matchAll(linkRe)) {
      if (!known.has(m[1])) offenders.push(`${path.relative(ROOT, file)}: link to missing ${m[1]}`)
    }
  }
  if (offenders.length) {
    throw new Error(`Problems in AI-facing output (${offenders.length}):\n${offenders.slice(0, 40).join('\n')}`)
  }
}

// Hand-written files that quote the counts, the agent rules or the rule table
syncCounts(ROOT, COUNTS)
// The category lists the docs site ships to the browser are the ones in scripts/catalog/site.json
{
  const list = (name, items) =>
    `export const ${name} = [\n${items.map((c) => `  { id: '${c.id}', title: '${c.title}', en: '${c.en}' },`).join('\n')}\n] as const`
  syncRegions(
    path.join(ROOT, 'src/docs/data/site.ts'),
    {
      categories: [
        list('COMPONENT_CATEGORIES', COMPONENT_CATEGORIES),
        list('CARD_DOMAIN_CATEGORIES', CARD_DOMAIN_CATEGORIES),
        list('BLOCK_CATEGORIES', BLOCK_CATEGORIES),
        list('PAGE_CATEGORIES', PAGE_CATEGORIES),
      ].join('\n\n'),
    },
    TS_MARKERS,
  )
}
for (const locale of ['zh-CN', 'en']) {
  syncRegions(path.join(ROOT, 'src/content/docs', locale, 'ai-agent.md'), {
    'agent-rules': ['````markdown', agentRulesMd.trim(), '````'].join('\n'),
    'checked-rules': rulesTable(RULES).join('\n'),
  })
}
{
  const handWritten = [
    'README.md',
    'AGENTS.md',
    'package.json',
    ...['docs', 'src/content/docs/zh-CN', 'src/content/docs/en'].flatMap((dir) =>
      fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith('.md')).map((f) => `${dir}/${f}`),
    ),
    'src/docs/i18n/ui.ts',
  ]
  const stale = findStaleCounts(ROOT, COUNTS, handWritten)
  if (stale.length) {
    throw new Error(
      `Item counts written by hand are out of date (${stale.length}). Fix the text, or register the place in COUNT_SITES (scripts/build/sync-docs.mjs) so the build keeps it current:\n${stale.join('\n')}`,
    )
  }
}

console.log(
  `Built shadcn registry: ${registryItems.length} items -> registry.json & public/r/*.json`,
)
console.log(
  `Generated API metadata -> src/docs/generated/{components,cards,blocks,pages}-api.json`,
)
console.log(
  `Generated AI Agent docs -> public/llms.txt, public/llms-full.txt, public/llms/catalog-index.json & ${agentTextFiles.length - 2} markdown files under public/llms/ and skills/glaze-ui/`,
)
