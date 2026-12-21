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
} from './catalog-meta.mjs'
import { COMPONENT_GUIDANCE, SELECTION_GROUPS, RUNTIME_CONTRACTS } from './component-guidance.mjs'
import { COMPONENTS_EN, CARDS_EN, BLOCKS_EN, PAGES_EN } from './i18n/catalog-en.mjs'
import { COMPONENT_GUIDANCE_EN, SELECTION_GROUPS_EN, RUNTIME_CONTRACTS_EN } from './i18n/guidance-en.mjs'

const require = createRequire(import.meta.url)
const ts = require('../node_modules/typescript')

const ROOT = path.resolve(new URL('..', import.meta.url).pathname)
const REG_ROOT = path.join(ROOT, 'registry/glaze')
const PUBLIC_R_DIR = path.join(ROOT, 'public/r')
const PUBLIC_LLMS_DIR = path.join(ROOT, 'public/llms')
const GENERATED_DIR = path.join(ROOT, 'src/docs/generated')

const REGISTRY_HOMEPAGE = SITE_META.homepage.replace(/\/$/, '')
const REGISTRY_BASE_URL = SITE_META.registryBaseUrl.replace(/\/$/, '')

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
    } else if (spec === '@/lib/glaze-icon') {
      regDeps.add(depRef('glaze-icon'))
    } else if (spec.startsWith('@/components/icons/')) {
      regDeps.add(depRef(`icon-${spec.replace('@/components/icons/', '')}`))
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
    /glaze-(grid|size-|popup|dialog-|drawer-|toast-|focus|topology|on-dark|elevated|glass-)|animate-glaze-|font-glaze-|-glaze-[a-z]|var\(--glaze-|rounded-(tile|overlay|inner|control|item|icon)/.test(
      code,
    )
  ) {
    regDeps.add(depRef('style'))
  }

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

// Parse TypeScript AST of a component/block file to extract Base UI-style Props API
function extractApiInfo(filePath) {
  const code = fs.readFileSync(filePath, 'utf8')
  const sf = ts.createSourceFile(path.basename(filePath), code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)

  const interfaces = new Map() // name -> { extends, props: [{name, type, optional, defaultValue, description}] }
  const typeIntersections = new Map() // aliasName -> string[] of referenced type names
  const typeAliases = []
  const componentDefaults = new Map() // componentName -> Map<prop, defaultStr>
  const componentPropsMap = new Map() // componentName -> interfaceName | inlineProps[]
  const componentExtendsMap = new Map() // componentName -> extends text for non-local prop types
  const exportedComponents = []

  // Pass 1: collect interfaces, type aliases, and component functions/forwardRefs
  for (const stmt of sf.statements) {
    const isExported = stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)

    if (ts.isInterfaceDeclaration(stmt)) {
      const ext = stmt.heritageClauses
        ? stmt.heritageClauses.map((h) => h.types.map((t) => t.getText(sf)).join(', ')).join(', ')
        : ''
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
      interfaces.set(stmt.name.text, { name: stmt.name.text, extends: ext, props })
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
      for (const el of stmt.exportClause.elements) {
        if (!el.isTypeOnly) exportedComponents.push(el.name.text)
      }
    }
  }

  // Merge defaults into interfaces / inline props per exported component
  const sections = []
  const consumedInterfaces = new Set()

  for (const compName of exportedComponents) {
    const defaults = componentDefaults.get(compName) || new Map()
    const mapped = componentPropsMap.get(compName)
    let props = []
    let extendsText = ''

    if (typeof mapped === 'string' && interfaces.has(mapped)) {
      consumedInterfaces.add(mapped)
      const iface = interfaces.get(mapped)
      extendsText = iface.extends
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
          for (const p of iface.props) {
            mergedProps.push({
              ...p,
              defaultValue: defaults.get(p.name) ?? p.defaultValue,
            })
          }
        } else {
          extParts.push(refName)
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
      props = iface.props.map((p) => ({
        ...p,
        defaultValue: defaults.get(p.name) ?? p.defaultValue,
      }))
    }

    if (!extendsText && componentExtendsMap.has(compName)) {
      extendsText = componentExtendsMap.get(compName)
    }

    sections.push({
      name: compName,
      extends: extendsText,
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
    exportedComponents,
    sections,
    helperInterfaces,
    typeAliases,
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
    (k) => /^glaze-(canvas|n\d+|e\d+|[a-z]+-\d+|inverse|on-inverse|on-accent|raised|track|scrim|ink|[a-z]+-dark)/.test(k) && !(k in dark),
  )
  if (missing.length) {
    throw new Error(`build-registry: dark theme is missing variables: ${missing.join(', ')}`)
  }

  const themeColors = Object.fromEntries(
    Object.keys(light)
      .filter((k) => !/^glaze-(dur|ease|shadow|glass|e\d)/.test(k))
      .map((k) => [`color-${k}`, `var(--${k})`]),
  )

  return {
    cssVars: {
      theme: {
        'font-display':
          '"IBM Plex Sans", "Noto Sans SC", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif',
        'font-sans':
          '"IBM Plex Sans", "Noto Sans SC", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif',
        'font-mono':
          '"IBM Plex Mono", ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, "Noto Sans SC", "PingFang SC", monospace',
        'radius-tile': '28px',
        'radius-overlay': '20px',
        'radius-inner': '18px',
        'radius-control': '14px',
        'radius-item': '12px',
        'radius-icon': '10px',
        ...themeColors,
        'shadow-glaze-subtle': 'var(--glaze-shadow-subtle)',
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
ensureDir(path.join(PUBLIC_LLMS_DIR, 'components'))
ensureDir(GENERATED_DIR)

const registryItems = [] // Full definitions for registry.json (without content)
const builtItems = [] // Full definitions for public/r/<name>.json (with content)

function addRegistryItem(itemSpec, fileContentsMap) {
  const manifestItem = {
    name: itemSpec.name,
    type: itemSpec.type,
    title: itemSpec.title,
    description: itemSpec.description,
    ...(itemSpec.dependencies?.length ? { dependencies: itemSpec.dependencies } : {}),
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
      '基础样式：颜色变量（浅色 / 暗色）、Tailwind v4 主题、4 列栅格和浮层动效。',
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
      '给 Markdown、富文本和 AI 回答用的排版样式：外层加 .typeset 即可，另有 docs / chat / reading / compact 四个预设。',
    registryDependencies: [depRef('style')],
    categories: ['core'],
    files: [{ path: typesetCssPath, type: 'registry:file', target: 'src/styles/typeset.css' }],
  },
  new Map([[typesetCssPath, typesetCssContent]]),
)

const tokensPath = 'registry/glaze/lib/tokens.ts'
const tokensContent = fs.readFileSync(path.join(ROOT, tokensPath), 'utf8')
addRegistryItem(
  {
    name: 'tokens',
    type: 'registry:lib',
    title: 'Glaze Design Tokens',
    description: '颜色与设计变量：9 种柔彩色 × 6 级深浅、4 种深色卡片、中性色、5 种状态色和图表配色。',
    categories: ['core'],
    files: [{ path: tokensPath, type: 'registry:lib', target: 'lib/tokens.ts' }],
  },
  new Map([[tokensPath, tokensContent]]),
)

const motionPath = 'registry/glaze/lib/motion.ts'
const motionContent = fs.readFileSync(path.join(ROOT, motionPath), 'utf8')
addRegistryItem(
  {
    name: 'motion',
    type: 'registry:lib',
    title: 'Glaze Motion & Surface Presets',
    description: '动效时长与缓动曲线、PRESS_CLASS 按压效果和浮层触发器上下文。',
    dependencies: ['motion'],
    categories: ['core'],
    files: [{ path: motionPath, type: 'registry:lib', target: 'lib/motion.ts' }],
  },
  new Map([[motionPath, motionContent]]),
)

const themeLibPath = 'registry/glaze/lib/theme.ts'
const themeLibContent = fs.readFileSync(path.join(ROOT, themeLibPath), 'utf8')
addRegistryItem(
  {
    name: 'theme',
    type: 'registry:lib',
    title: 'Glaze Theme Controller',
    description:
      '浅色 / 暗色 / 跟随系统的主题控制：useTheme、防闪烁脚本 THEME_INIT_SCRIPT 和跨标签页同步。',
    registryDependencies: [depRef('style')],
    categories: ['core'],
    files: [{ path: themeLibPath, type: 'registry:lib', target: 'lib/theme.ts' }],
  },
  new Map([[themeLibPath, themeLibContent]]),
)

const topologyLibPath = 'registry/glaze/lib/topology.ts'
const topologyLibContent = fs.readFileSync(path.join(ROOT, topologyLibPath), 'utf8')
addRegistryItem(
  {
    name: 'topology',
    type: 'registry:lib',
    title: 'Glaze Topology Data, ELK Layout & Trace Utils',
    description: '拓扑图的数据模型、路径追踪、分组折叠、故障影响和自动布局。',
    dependencies: ['@xyflow/react', 'elkjs'],
    registryDependencies: [depRef('tokens')],
    categories: ['topology'],
    files: [{ path: topologyLibPath, type: 'registry:lib', target: 'lib/topology.ts' }],
  },
  new Map([[topologyLibPath, topologyLibContent]]),
)

const socialIconsLibPath = 'registry/glaze/lib/social-icons.ts'
const socialIconsLibContent = fs.readFileSync(path.join(ROOT, socialIconsLibPath), 'utf8')
addRegistryItem(
  {
    name: 'social-icons',
    type: 'registry:lib',
    title: 'Glaze Official Simple Icons SVG Paths',
    description: '70 个社交、设计、开发和影音平台的官方图标路径与品牌色（来自 simple-icons）。',
    categories: ['social'],
    files: [{ path: socialIconsLibPath, type: 'registry:lib', target: 'lib/social-icons.ts' }],
  },
  new Map([[socialIconsLibPath, socialIconsLibContent]]),
)

const socialLibPath = 'registry/glaze/lib/social.ts'
const socialLibContent = fs.readFileSync(path.join(ROOT, socialLibPath), 'utf8')
addRegistryItem(
  {
    name: 'social',
    type: 'registry:lib',
    title: 'Glaze Social Platforms Registry',
    description: '86 个社交、内容、开源、设计和音视频平台的图标与预设数据。',
    dependencies: ['cn', '@phosphor-icons/react'],
    registryDependencies: [depRef('tokens'), depRef('social-icons')],
    categories: ['social'],
    files: [{ path: socialLibPath, type: 'registry:lib', target: 'lib/social.ts' }],
  },
  new Map([[socialLibPath, socialLibContent]]),
)

const financeLibPath = 'registry/glaze/lib/finance.ts'
const financeLibContent = fs.readFileSync(path.join(ROOT, financeLibPath), 'utf8')
addRegistryItem(
  {
    name: 'finance',
    type: 'registry:lib',
    title: 'Glaze Finance & Market Helpers',
    description: '金融卡片通用的涨跌配色、分时序列重基准与百分比格式化工具。',
    registryDependencies: [depRef('tokens')],
    categories: ['finance'],
    files: [{ path: financeLibPath, type: 'registry:lib', target: 'lib/finance.ts' }],
  },
  new Map([[financeLibPath, financeLibContent]]),
)

const glazeIconLibPath = 'registry/glaze/lib/glaze-icon.tsx'
const glazeIconLibContent = fs.readFileSync(path.join(ROOT, glazeIconLibPath), 'utf8')
addRegistryItem(
  {
    name: 'glaze-icon',
    type: 'registry:lib',
    title: 'Glaze Icon Runtime',
    description: '釉面图标的渲染器：GlazeIcon 与 createGlazeIcon，颜色跟随 9 种柔彩色和明暗主题。',
    dependencies: ['cn'],
    registryDependencies: analyzeFileDependencies(glazeIconLibContent, 'glaze-icon').registryDependencies,
    categories: ['icons'],
    files: [{ path: glazeIconLibPath, type: 'registry:lib', target: 'lib/glaze-icon.tsx' }],
  },
  new Map([[glazeIconLibPath, glazeIconLibContent]]),
)

// Glaze Icons: one registry item per icon, generated by glaze-icons/export.mjs
const glazeIconsData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/docs/generated/glaze-icons.json'), 'utf8'))
const glazeIconCategories = Object.fromEntries(glazeIconsData.categories.map((c) => [c.id, c]))
for (const icon of glazeIconsData.icons) {
  const relPath = `registry/glaze/icons/${icon.name}.tsx`
  const content = fs.readFileSync(path.join(ROOT, relPath), 'utf8')
  addRegistryItem(
    {
      name: `icon-${icon.name}`,
      type: 'registry:component',
      title: `${icon.exportName} (${icon.zh})`,
      description: `${icon.zh}图标，${glazeIconCategories[icon.category]?.cn ?? icon.category}。`,
      registryDependencies: [depRef('glaze-icon')],
      categories: ['icons', icon.category],
      files: [{ path: relPath, type: 'registry:component', target: `components/icons/${icon.name}.tsx` }],
    },
    new Map([[relPath, content]]),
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

for (const meta of COMPONENTS_CATALOG) {
  const relPath = `registry/glaze/ui/${meta.slug}.tsx`
  const absPath = path.join(ROOT, relPath)
  const content = fs.readFileSync(absPath, 'utf8')
  const deps = analyzeFileDependencies(content, meta.slug)
  const api = extractApiInfo(absPath)

  addRegistryItem(
    {
      name: meta.slug,
      type: 'registry:ui',
      title: `${meta.title} (${meta.cnTitle})`,
      description: meta.description,
      dependencies: deps.dependencies,
      registryDependencies: deps.registryDependencies,
      categories: [meta.category],
      files: [{ path: relPath, type: 'registry:ui' }],
    },
    new Map([[relPath, content]]),
  )

  const compEn = COMPONENTS_EN[meta.slug]
  componentsApiMap[meta.slug] = {
    ...meta,
    ...(compEn?.description ? { descriptionEn: compEn.description } : {}),
    dataAttributes: (meta.dataAttributes ?? []).map((da) => {
      const descEn = compEn?.dataAttributes?.[da.attr]
      return descEn ? { ...da, descEn } : da
    }),
    baseUiUrl: meta.baseUiSlug ? `${SITE_META.baseUiDocsBase}/${meta.baseUiSlug}` : null,
    dependencies: deps.dependencies,
    registryDependencies: deps.registryDependencies,
    guidance: resolveGuidance(meta.slug),
    api,
    sourceCode: content,
  }
}

// 3. All Cards (specialized component dimension)
const cardsApiList = []

for (const [code, componentName, cnName, slots, domain] of CARDS_CATALOG_RAW) {
  const slug = toKebab(componentName)
  const size = code[0].toLowerCase() // s | w | t | l | f
  const relPath = `registry/glaze/cards/${slug}.tsx`
  const absPath = path.join(ROOT, relPath)
  if (!fs.existsSync(absPath)) {
    throw new Error(`Missing card file for ${componentName}: ${absPath}`)
  }
  const content = fs.readFileSync(absPath, 'utf8')
  const deps = analyzeFileDependencies(content, slug)
  const api = extractApiInfo(absPath)

  addRegistryItem(
    {
      name: slug,
      type: 'registry:component',
      title: `${code} ${cnName} (${componentName})`,
      description: `${cnName}（${code} · 尺寸 ${size.toUpperCase()}）— ${slots}`,
      dependencies: deps.dependencies,
      registryDependencies: deps.registryDependencies,
      categories: ['cards', domain, `size-${size}`],
      files: [{ path: relPath, type: 'registry:component', target: `components/cards/${slug}.tsx` }],
    },
    new Map([[relPath, content]]),
  )

  const cardEn = CARDS_EN[componentName]
  cardsApiList.push({
    code,
    slug,
    componentName,
    cnName,
    ...(cardEn?.enName ? { enName: cardEn.enName } : {}),
    slots,
    ...(cardEn?.slots ? { slotsEn: cardEn.slots } : {}),
    size,
    domain,
    dependencies: deps.dependencies,
    registryDependencies: deps.registryDependencies,
    props: api.sections[0]?.props || [],
    sourceCode: content,
  })
}

// 4. All Reusable Business Blocks
const blocksApiList = []

for (const block of BLOCKS_CATALOG) {
  const relPath = `registry/glaze/blocks/${block.slug}.tsx`
  const absPath = path.join(ROOT, relPath)
  if (!fs.existsSync(absPath)) {
    throw new Error(`Missing block file for ${block.slug}: ${absPath}`)
  }
  const content = fs.readFileSync(absPath, 'utf8')
  const deps = analyzeFileDependencies(content, block.slug)
  const api = extractApiInfo(absPath)

  addRegistryItem(
    {
      name: block.slug,
      type: 'registry:block',
      title: `${block.title} (${block.exportName})`,
      description: block.description,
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
    sourceCode: content,
  })
}

// 5. All Full Application Pages
const pagesApiList = []

for (const page of PAGES_CATALOG) {
  const relPath = `registry/glaze/pages/${page.file}`
  const absPath = path.join(ROOT, relPath)
  if (!fs.existsSync(absPath)) {
    throw new Error(`Missing page file for ${page.slug}: ${absPath}`)
  }
  const content = fs.readFileSync(absPath, 'utf8')
  const deps = analyzeFileDependencies(content, page.registryName)

  addRegistryItem(
    {
      name: page.registryName,
      type: 'registry:block',
      title: `Page ${page.index} · ${page.title}`,
      description: page.description,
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
}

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
function renderComponentMarkdown(comp) {
  const lines = []
  lines.push(`# ${comp.title} (${comp.cnTitle})`)
  lines.push('')
  lines.push(`> ${comp.description}`)
  lines.push('')
  lines.push('## Installation (shadcn CLI)')
  lines.push('')
  lines.push('```bash')
  lines.push(`npx shadcn@latest add @glaze/${comp.slug}`)
  lines.push('```')
  lines.push('')
  lines.push(`- **Registry JSON**: \`/r/${comp.slug}.json\``)
  lines.push(`- **Import Path**: \`@/components/ui/${comp.slug}\``)
  lines.push(`- **Exports**: ${comp.api.exportedComponents.map((c) => `\`${c}\``).join(', ') || `\`${comp.title}\``}`)
  if (comp.baseUiUrl) {
    lines.push(`- **Base UI Primitive**: \`${comp.baseUiPackage}\` ([Base UI Docs](${comp.baseUiUrl}))`)
  }
  if (comp.dependencies.length) {
    lines.push(`- **NPM Dependencies**: ${comp.dependencies.map((d) => `\`${d}\``).join(', ')}`)
  }
  if (comp.registryDependencies.length) {
    lines.push(`- **Registry Dependencies**: ${comp.registryDependencies.map((d) => `\`${d}\``).join(', ')}`)
  }
  lines.push('')

  if (comp.guidance?.whenToUse?.length || comp.guidance?.alternatives?.length) {
    lines.push('## When to Use & Alternatives')
    lines.push('')
    if (comp.guidance.whenToUse?.length) {
      for (const item of comp.guidance.whenToUse) {
        lines.push(`- ${item}`)
      }
      lines.push('')
    }
    if (comp.guidance.alternatives?.length) {
      lines.push('| Alternative | When to Choose It Instead |')
      lines.push('| --- | --- |')
      for (const alt of comp.guidance.alternatives) {
        lines.push(`| [${alt.title} (${alt.cnTitle})](/llms/components/${alt.slug}.md) | ${alt.when} |`)
      }
      lines.push('')
    }
  }

  if (comp.guidance?.accessibility) {
    lines.push('## Keyboard & Reduced Motion')
    lines.push('')
    if (comp.guidance.accessibility.keys?.length) {
      lines.push('| Key | Action |')
      lines.push('| --- | --- |')
      for (const kb of comp.guidance.accessibility.keys) {
        lines.push(`| \`${kb.key}\` | ${kb.desc} |`)
      }
      lines.push('')
    }
    if (comp.guidance.accessibility.reducedMotion) {
      lines.push(`- **Reduced Motion**: ${comp.guidance.accessibility.reducedMotion}`)
      lines.push('')
    }
  }

  // API Reference (Base UI style)
  lines.push('## API Reference')
  lines.push('')
  for (const sec of comp.api.sections) {
    lines.push(`### ${sec.name}`)
    if (sec.extends) {
      lines.push('')
      lines.push(`Extends: \`${sec.extends}\``)
    }
    lines.push('')
    if (sec.props.length > 0) {
      lines.push('| Prop | Type | Default | Description |')
      lines.push('| --- | --- | --- | --- |')
      for (const p of sec.props) {
        const nameCell = `\`${p.name}${p.required ? '' : '?'}\``
        const typeCell = `\`${p.type.replace(/\|/g, '\\|')}\``
        const defCell = p.defaultValue ? `\`${p.defaultValue.replace(/\|/g, '\\|')}\`` : '—'
        const descCell = p.description || '—'
        lines.push(`| ${nameCell} | ${typeCell} | ${defCell} | ${descCell} |`)
      }
    } else {
      lines.push('Inherits standard Base UI / HTML element props.')
    }
    lines.push('')
  }

  if (comp.api.helperInterfaces.length > 0) {
    lines.push('### Supporting Types')
    lines.push('')
    for (const hi of comp.api.helperInterfaces) {
      lines.push(`#### \`${hi.name}\``)
      lines.push('')
      lines.push('| Property | Type | Required |')
      lines.push('| --- | --- | --- |')
      for (const p of hi.props) {
        lines.push(`| \`${p.name}\` | \`${p.type.replace(/\|/g, '\\|')}\` | ${p.required ? 'Yes' : 'No'} |`)
      }
      lines.push('')
    }
  }

  if (comp.dataAttributes?.length > 0) {
    lines.push('### Data Attributes (Base UI State)')
    lines.push('')
    lines.push('| Attribute | Description |')
    lines.push('| --- | --- |')
    for (const da of comp.dataAttributes) {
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

  lines.push('## Source Code')
  lines.push('')
  lines.push('```tsx')
  lines.push(comp.sourceCode.trim())
  lines.push('```')
  lines.push('')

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

Glaze is an accessible React 19 design system built on **Base UI 1.9** (\`@base-ui/react\`), **Tailwind CSS v4**, **Recharts v3**, **Phosphor Icons** (\`@phosphor-icons/react\`), and **shadcn/ui Registry**.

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
`
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'getting-started.md'), gettingStartedMd, 'utf8')

// Write foundations.md
const foundationsMd = `# Glaze Design Foundations & Strict Rules for AI Agents

## Canvas & Card Rules (CRITICAL)
- Page canvas background MUST be \`bg-glaze-canvas\` (\`--glaze-canvas\`: \`#F2F4F8\` light / \`#0D0F13\` dark).
- Cards (\`<Tile>\`) have **NO border and NO box-shadow** on the canvas in either theme; elevation is created purely by surface contrast (tile surface \`--glaze-n0\` or pastel tone against the canvas).
- Border radius scale:
  - \`rounded-tile\` (\`28px\`): \`Tile\`, \`Dialog\`, \`Drawer\`
  - \`rounded-overlay\` (\`20px\`): floating popups (\`Menu\`, \`Select\`, \`Popover\`, \`Combobox\`, \`ContextMenu\`, \`Toast\`)
  - \`rounded-inner\` (\`18px\`): multiline & nested surfaces (\`Textarea\`, \`FieldSet\`, \`Accordion\`, \`Collapsible\`)
  - \`rounded-full\`: ALL single-line controls (\`Button\`, \`Input\`, \`Select\`, \`Combobox\`, \`Autocomplete\`, \`NumberField\`, \`Switch\`, \`Toggle\`, \`Tabs\`, \`SegmentedControl\`, \`Menubar\`, \`Toolbar\`) at standard \`44px\` height (\`h-11\`), soft background \`bg-glaze-n25\`, borderless by default.

## Four-Layer Architecture
1. **UI Components** (\`@/components/ui/*\`): ${COMPONENTS_CATALOG.length} atomic Base UI, primitive, chart, AI, and topology components.
2. **Cards** (\`@/components/cards/*\`, URL \`/cards\`): ${cardsApiList.length} specialized Bento tile components across S/W/T/L/F sizes.
3. **Blocks** (\`@/components/blocks/*\`, URL \`/blocks\`): ${blocksApiList.length} reusable multi-component business modules (Auth, KPI Overview, CRUD Data Management, Pricing, Calendar Booking, AI Workbench, etc.).
4. **Pages** (\`@/components/pages/*\`, URL \`/pages\`): ${pagesApiList.length} full end-to-end application pages previewable standalone at \`/view/pages/<slug>\`.

## Typography
- Default font stacks (all SIL OFL): \`--font-display\` and \`--font-sans\` pair \`IBM Plex Sans\` with \`Noto Sans SC\` (falling back to native OS fonts when webfonts are not loaded); \`--font-mono\` pairs \`IBM Plex Mono\` with CJK sans-serif fallbacks so inline Chinese comments never drop to Songti/serif.
- Low-DPI protection: on 1x displays (\`max-resolution: 1.49dppx\`), \`@layer theme\` keeps \`IBM Plex Sans\` / \`IBM Plex Mono\` for Latin and numerals while falling back Chinese glyphs to native pixel-hinted CJK (\`Microsoft YaHei UI\` / \`PingFang SC\`); HiDPI displays (\`>= 1.5dppx\`) use \`Noto Sans SC\`. Users can override \`--font-display\`, \`--font-sans\`, and \`--font-mono\` via \`@theme\` (or \`@theme inline\` for \`next/font\` / Astro Fonts CSS variables) after importing \`glaze.css\`.
- Global defaults: \`font-optical-sizing: auto\`, \`font-variant-numeric: tabular-nums\`, \`text-autospace: normal\`, and \`font-synthesis-style: none\` (prevents faux-italic distortion on CJK).
- Font smoothing: native subpixel rendering is preserved on 1x displays so small CJK strokes stay crisp; grayscale \`antialiased\` is applied only on HiDPI (\`>= 2dppx\`) and dark surfaces (\`.dark\`, \`.glaze-on-dark\`).
- Weight hierarchy: \`700\` (\`font-bold\`) for large KPI numbers; \`600\` (\`font-semibold\`) for page titles (\`tracking-[-0.015em]\`), card/section titles, small headings, and bold body emphasis; \`500\` for controls/labels; \`400\` for body copy. Avoid \`800\` (\`font-extrabold\`), and never use fractional font sizes or \`text-glaze-n500\` on \`12px\` body/metadata text.

## Color Tokens
- **9 Pastel Hue Families** (\`Hue\`): \`sky\`, \`mint\`, \`peach\`, \`lilac\`, \`rose\`, \`lemon\`, \`aqua\`, \`periwinkle\`, \`coral\` — each with 6 shades: \`50, 100, 300, 500, 700, 900\`.
- **14 Tile Tones** (\`TileTone\`): \`white\` + 9 pastel hues + 4 dark focus tones (\`sky-dark\`, \`lilac-dark\`, \`aqua-dark\`, \`ink\`).
- **5 Semantic Statuses** (\`Status\`): \`normal\` (mint), \`warning\` (peach), \`error\` (coral), \`info\` (sky), \`disabled\` (neutral).
- **NEVER hard-code hex or \`bg-white\`** in class names. Use token utilities (\`bg-glaze-canvas\`, \`bg-glaze-n25\`, \`text-glaze-n900\`, \`bg-glaze-sky-100\`, \`text-glaze-sky-700\`) or \`var(--glaze-*)\` in inline styles. \`HUE_PALETTES\` / \`TILE_THEMES\` / \`SEMANTIC_TOKENS\` / \`DATAVIZ_PALETTES\` values are \`var(--glaze-*)\` references that follow the active theme; literal hex per theme lives in \`HUE_HEX[mode]\`.

## Dark Mode (class-driven, CSS variables only)
- Toggle \`.dark\` on \`<html>\`. Inline \`THEME_INIT_SCRIPT\` from \`@/lib/theme\` in \`<head>\` to avoid a flash; read/write the preference (\`light | dark | system\`, localStorage key \`glaze-theme\`) with \`useTheme()\` or drop in \`<ThemeToggle />\` (\`@glaze/theme-toggle\`, variants \`icon\` / \`segmented\`).
- **Mirrored scales**: neutral \`n0\` is always the tile surface and \`n900\` always body text. Hue steps \`50/100/300\` become deep low-chroma tints in dark, \`700/900\` become light text, \`500\` stays. So \`bg-glaze-<hue>-100\` + \`text-glaze-<hue>-700|900\` works in both themes.
- **Inverse fills**: primary buttons, tooltips, checked states use \`bg-glaze-inverse text-glaze-on-inverse\` (hover \`bg-glaze-inverse-hover\`). Text on a solid \`bg-glaze-<hue>-700|900\` fill is \`text-glaze-on-inverse\`, not \`text-white\`. Text and knobs on a saturated \`500\` fill (switch thumb, active chip) use \`text-glaze-on-accent\` / \`bg-glaze-on-accent\`, white in both themes.
- **Shadows**: \`shadow-glaze-subtle\` for small controls and raised pills, \`shadow-glaze-knob\` for slider / switch thumbs, \`shadow-glaze-overlay\` / \`shadow-glaze-modal\` for floating layers. Never \`shadow-[…rgba(…)]\`.
- **Tracks & pills**: \`bg-glaze-track\` for tracks, \`bg-glaze-raised\` for the active pill / thumb sitting on a soft track, \`bg-glaze-scrim\` for modal backdrops.
- **Always-dark surfaces** (deep tiles, code blocks, dark bubbles) add the \`glaze-on-dark\` class so nested scales resolve to their light values; backgrounds are \`bg-glaze-ink\`, \`bg-glaze-sky-dark\`, \`bg-glaze-lilac-dark\`, \`bg-glaze-aqua-dark\`. White text and tints inside them are \`text-glaze-n0\` / \`bg-glaze-n0/15\` (or \`theme.ink\` / \`alpha(theme.ink, 15)\` in a deep tile), never \`text-white\` / \`rgba(255,255,255,…)\`.
- **Glass on pastel tiles**: use \`glass(0.6)\` from \`@/lib/tokens\` or the \`glaze-glass-60\` utility instead of \`bg-white/60\`. Per-tile foregrounds come from \`theme.ink\` / \`theme.onInk\`; detect the white tile with \`theme.id === 'white'\`; build translucent colors with \`alpha(color, 25)\`.
- **Overlays** (\`.glaze-popup\`, Dialog, Drawer, Toast, \`.glaze-elevated\`) automatically use a one-step-lifted neutral scale in dark. Add \`.light\` / \`.dark\` to any container to pin a sub-tree to one theme.

## Base UI v1.9 Conventions (DO NOT USE RADIX PATTERNS)
- **NEVER** pass \`asChild\` (that is Radix UI). Base UI uses the \`render\` prop (e.g., \`<DialogTrigger render={<Button>Open</Button>} />\`).
- Import directly from single component files: \`@/components/ui/button\`, \`@/components/cards/status-card\`, \`@/components/blocks/auth-login-block\`, \`@/lib/tokens\`, \`@/lib/motion\`.
- Utility class merger is \`import { cn } from 'cn'\` (\`shadcn-ui/cn\`).
- Icons: controls, list rows and inline status use \`@phosphor-icons/react\` (14–20px; put them in \`<ItemIcon>\` when they need a tinted box). Card hero icons, app entries, empty and result states use Glaze Icons inside \`<FeatureIcon>\` (24px and up): install \`@glaze/icon-<name>\`, import \`{ XxxIcon } from '@/components/icons/<name>'\`, pass the component (\`icon={WalletIcon}\`). See [/llms/icons.md](/llms/icons.md) for every name.

## Customizing Components (shadcn-style)
- Every rendered part accepts \`className\` (merged last with \`cn\`, so it wins) and forwards the rest of its HTML / Base UI props. Do not look for style props like \`maxWidth\`, \`width\` or \`xxxClassName\`; they do not exist.
- Composite components are composition-only, with shadcn names: the root keeps the plain name (\`Drawer\`, \`Select\`, \`Tooltip\`) and parts are \`DrawerTrigger\`, \`DrawerContent\`, \`DrawerHeader\`, \`DrawerTitle\`, \`DrawerFooter\`, \`SelectTrigger\`, \`SelectItem\`… There are no \`title\` / \`footer\` / \`items\` / \`options\` shortcut props. Glaze-only components (charts, AI, topology, \`SegmentedControl\`, \`StatusPill\`) take data props and also export composable parts.
- Every part carries \`data-slot="<component>-<part>"\`; style descendants from a parent with \`[&_[data-slot=drawer-footer]]:justify-between\`.
- Root state props (\`open\`, \`defaultOpen\`, \`onOpenChange\`, \`value\`, \`onValueChange\`, \`disabled\`…) pass straight through to Base UI.

## 4-Column Dense Bento Grid
- Use \`<Grid>\` (\`.glaze-grid\`: 4 cols desktop, 2 cols tablet, 1 col mobile, 16px gap, \`grid-auto-flow: row dense\`).
- Tile sizes:
  - \`s\` (1×1, min 200px)
  - \`w\` (2×1, min 200px)
  - \`t\` (1×2, min 416px)
  - \`l\` (2×2, min 416px)
  - \`f\` (full-width 4×auto)

## Typeset (rendered Markdown, CMS & AI output)
- Install \`@glaze/typeset\` and \`@import "./typeset.css"\` after \`glaze.css\`. Wrap HTML you do not control in \`<div class="typeset">\`; never hand-style \`h2 / p / ul / table\` of rendered Markdown with utilities.
- Presets only reassign variables: \`typeset-docs\` (docs pages), \`typeset-chat\` (chat bubbles / streamed answers), \`typeset-reading\` (long-form), \`typeset-compact\` (cards, popovers). Tune with \`--typeset-size\`, \`--typeset-leading\`, \`--typeset-flow\` (also \`--typeset-font-body|heading|mono\`, \`--typeset-h1..h4\`, \`--typeset-ink\`, \`--typeset-link\`).
- Add \`typeset-inherit\` on pastel / deep Tiles and chat bubbles so every ink follows the surrounding text colour. Opt a subtree out with \`not-typeset\` or \`data-not-typeset\`; wrap wide tables in \`<div class="typeset-scroll">\`.
- Rules live in \`@layer components\` with zero specificity, so utilities always win; spacing is \`margin-block-start\` only (safe while streaming). Typeset sets no max-width — size the container (e.g. \`max-w-[68ch]\`).

## Copy Rules (UI text you write with Glaze)
- Do not explain the UI in the UI. No subtitle under a heading that says what the section is, what it supports, or how to operate it ("支持…", "可…", "拖拽…调整…"). Affordances (drag handles, segmented controls, placeholders, empty states) carry that.
- Subtitles and descriptions hold data or state only ("5 人 · 2 位管理员", "2 秒前保存"). No data → no subtitle; leave optional \`subtitle\` / \`description\` props unset.
- Use the plain everyday word, never an invented or literally translated term: 卡片 (not 瓷砖 / 格子), 字号、行高、间距 (not 节奏), 颜色 (not 色相), 通知 (not 3D 堆叠通知). Names are short nouns; buttons are 2–4 character actions ("登录", not "立即登录"); no mixed "管理员 Admin".
- No self-praise or implementation trivia in user-facing text ("纯 CSS", "GPU 合成", "企业级", "开箱即用"). Sample data should look like a real product, not be about the component library itself.

## Motion Rules (CSS-First, GPU-Composited)
- NEVER use \`backdrop-blur\` on modal/drawer backdrops.
- \`PRESS_SCALE\` (\`0.97\`) is ONLY for standalone compact actions (\`Button\`, \`Toggle\`, \`Checkbox\`, \`Radio\`, \`ToolbarButton\`). NEVER scale popup triggers, \`Select\`, \`Tabs\`, \`Switch\`, or \`Tile\`.
- Duration tiers: Fast \`150ms/120ms\` (popups & press), Base \`200ms/150ms\` (tabs, switch, dialog, accordion), Emphasized \`300ms/220ms\` (drawer) & \`360ms\` (3D stacked toast).

## Accessibility & Reduced Motion Contract
- **Reduced Motion**: CSS transitions/keyframes disable under \`@media (prefers-reduced-motion: reduce)\`; \`motion/react\` components check \`useReducedMotion()\`; Recharts charts check \`useChartAnimate(animate)\` from \`@/components/ui/chart\` so SVG animations turn off automatically.
- **Chart Keyboard Reading**: \`ChartContainer\` accepts \`a11ySummary\` (wired into \`LineChart\`, \`AreaChart\`, \`BarChart\`, \`PieChart\`, \`RadarChart\`, \`ComposedChart\`, \`WaterfallChart\`) so keyboard users can focus a chart and step through data points with \`←\` / \`→\` / \`Home\` / \`End\` / \`Esc\`, announced via \`aria-live="polite"\`.
- **Drag-and-Drop Keyboard Reordering**: \`SortableListBlock\` and \`KanbanBoardBlock\` support \`Space\` to pick up / confirm, \`↑\` / \`↓\` to reorder, \`←\` / \`→\` to move across columns (Kanban), and \`Esc\` to cancel, with \`aria-live="polite"\` status announcements.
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
      blockSlugs: c.blockSlugs ?? [],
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

// Write selection-guide.md (Decision matrices + accessibility runtime contract)
const selectionGuideLines = [
  '# Glaze Component Selection Guide & Keyboard Contract',
  '',
  '> Quick decision tables for choosing between similar Glaze components, plus runtime keyboard and reduced-motion guarantees.',
  '',
]
for (const group of SELECTION_GROUPS) {
  selectionGuideLines.push(`## ${group.enTitle} (${group.title})`)
  selectionGuideLines.push('')
  selectionGuideLines.push('| Component | Best For | Avoid / Pick Instead |')
  selectionGuideLines.push('| --- | --- | --- |')
  for (const item of group.items) {
    const meta = componentCatalogBySlug.get(item.slug)
    selectionGuideLines.push(
      `| [${meta.title} (${meta.cnTitle})](/llms/components/${item.slug}.md) | ${item.bestFor} | ${item.avoidWhen} |`,
    )
  }
  selectionGuideLines.push('')
}
selectionGuideLines.push(
  '## Keyboard & Reduced-Motion Runtime Contract',
  '',
  '| Surface | Keyboard Interaction | Reduced Motion & Live Region |',
  '| --- | --- | --- |',
  ...RUNTIME_CONTRACTS.map(
    (c) => `| ${c.enSurface} | ${c.enKeyboard} | ${c.enReducedMotion} |`,
  ),
  '',
)
const selectionGuideMd = selectionGuideLines.join('\n')
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'selection-guide.md'), selectionGuideMd, 'utf8')

// Write cards.md
const cardsMdLines = [
  `# Glaze ${cardsApiList.length} Specialized Cards Catalog`,
  '',
  'Cards are specialized Bento components on the same dimension as UI components. Install any card via `npx shadcn@latest add @glaze/<slug>` and import from `@/components/cards/<slug>`.',
  '',
  '| Code | Component | Registry Name | Size | Domain | Slots / Structure |',
  '| --- | --- | --- | --- | --- | --- |',
]
for (const c of cardsApiList) {
  cardsMdLines.push(
    `| ${c.code} | \`${c.componentName}\` | \`@glaze/${c.slug}\` | ${c.size.toUpperCase()} | ${c.domain} | ${c.cnName} — ${c.slots} |`,
  )
}
cardsMdLines.push('')
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'cards.md'), cardsMdLines.join('\n'), 'utf8')

// Write blocks.md
const blocksMdLines = [
  `# Glaze ${blocksApiList.length} Reusable Business Blocks`,
  '',
  'Blocks are multi-component composite business sections built on top of Glaze UI primitives and Cards (inspired by shadcn Blocks). View standalone at `/view/blocks/<slug>` or install via `npx shadcn@latest add @glaze/<slug>`.',
  '',
  '| Block | Export | Category | Registry CLI | Description |',
  '| --- | --- | --- | --- | --- |',
]
for (const b of blocksApiList) {
  blocksMdLines.push(
    `| ${b.title} | \`${b.exportName}\` | ${b.category} | \`npx shadcn@latest add @glaze/${b.slug}\` | ${b.description} |`,
  )
}
blocksMdLines.push('')
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'blocks.md'), blocksMdLines.join('\n'), 'utf8')

// Write icons.md
const iconsMdLines = [
  `# Glaze Icons (${glazeIconsData.icons.length})`,
  '',
  'Glazed multi-tone icons for `<FeatureIcon>` (card hero icons, app entries, empty and result states). Each icon is its own registry item: `npx shadcn@latest add @glaze/icon-<name>`, then `import { XxxIcon } from \'@/components/icons/<name>\'` and pass the component: `<FeatureIcon icon={WalletIcon} hue="mint" />`. Standalone: `<WalletIcon hue="lemon" size={32} />` (`variant`: `glaze` | `flat` | `mono`). Every icon plays a short hover motion that acts out its meaning (`trigger`: `hover` | `parent` | `none`; controlled `hover` boolean; reduced-motion aware). Controls and list rows keep using `@phosphor-icons/react`.',
  '',
]
for (const cat of glazeIconsData.categories) {
  const list = glazeIconsData.icons.filter((i) => i.category === cat.id)
  if (!list.length) continue
  iconsMdLines.push(`## ${cat.en} (${cat.cn})`, '')
  iconsMdLines.push(list.map((i) => `\`${i.name}\` ${i.zh}`).join(' · '), '')
}
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'icons.md'), iconsMdLines.join('\n'), 'utf8')

// Write pages.md
const pagesMdLines = [
  `# Glaze ${pagesApiList.length} Full Application Pages`,
  '',
  'Each page can be viewed standalone at `/view/pages/<slug>` (outside the docs frame) or installed via shadcn CLI.',
  '',
  '| # | Title | Category | Standalone Route | Registry CLI | Description |',
  '| --- | --- | --- | --- | --- | --- |',
]
for (const p of pagesApiList) {
  pagesMdLines.push(
    `| ${p.index} | ${p.title} (\`${p.exportName}\`) | ${p.category} | \`/view/pages/${p.slug}\` | \`npx shadcn@latest add @glaze/${p.registryName}\` | ${p.description} |`,
  )
}
pagesMdLines.push('')
fs.writeFileSync(path.join(PUBLIC_LLMS_DIR, 'pages.md'), pagesMdLines.join('\n'), 'utf8')

// Write public/llms.txt (llmstxt.org standard)
const llmsTxtLines = [
  `# ${SITE_META.cnName} Design System`,
  '',
  `> ${SITE_META.tagline}. ${COMPONENTS_CATALOG.length} single-file UI components, ${cardsApiList.length} specialized Bento cards, ${blocksApiList.length} reusable business blocks, and ${pagesApiList.length} full application pages published as a shadcn Registry.`,
  '',
  '## Quick CLI Reference',
  '',
  `- Repository: ${SITE_META.repository}`,
  `- Registry URL Template: \`${REGISTRY_BASE_URL}/r/{name}.json\``,
  `- Registry Manifest: \`${REGISTRY_BASE_URL}/r/registry.json\``,
  `- Full Consolidated AI Reference: \`${REGISTRY_BASE_URL}/llms-full.txt\``,
  '- Install Base Theme & Tokens: `npx shadcn@latest add @glaze/style`',
  '- Install Any Component, Card, Block, or Page: `npx shadcn@latest add @glaze/<name>`',
  '',
  '## Core Documentation',
  '',
  '- [Getting Started & Registry Setup](/llms/getting-started.md): Configure `components.json`, install `@glaze/style`, and wrap providers.',
  '- [Design Foundations & Strict Rules](/llms/foundations.md): Canvas, shadowless cards, capsule radii, 9 pastel hues, class-driven dark mode, 4-col dense grid, Base UI v1.9 conventions, Typeset for rendered Markdown / AI output, CSS-first motion & accessibility rules.',
  '- [Component Selection Guide & Keyboard Contract](/llms/selection-guide.md): Decision tables for choosing between similar components (Select vs Combobox vs Menu, Dialog vs AlertDialog vs Drawer, charts, AI elements) plus keyboard & reduced-motion guarantees.',
  `- [${cardsApiList.length} Specialized Cards Catalog](/llms/cards.md): Complete index of S/W/T/L/F Bento cards (\`/cards\`).`,
  `- [${blocksApiList.length} Reusable Business Blocks](/llms/blocks.md): Composite multi-component business modules (\`/blocks\`).`,
  `- [${pagesApiList.length} Full Application Pages](/llms/pages.md): End-to-end pages and their standalone preview routes (\`/pages\`).`,
  `- [${glazeIconsData.icons.length} Glaze Icons](/llms/icons.md): Every icon name for \`<FeatureIcon>\`, grouped by category (\`/icons\`).`,
  '',
]

for (const cat of COMPONENT_CATEGORIES) {
  llmsTxtLines.push(`## Components — ${cat.en} (${cat.title})`)
  llmsTxtLines.push('')
  for (const c of COMPONENTS_CATALOG.filter((x) => x.category === cat.id)) {
    llmsTxtLines.push(`- [${c.title} (${c.cnTitle})](/llms/components/${c.slug}.md): ${c.description}`)
  }
  llmsTxtLines.push('')
}
fs.writeFileSync(path.join(ROOT, 'public/llms.txt'), llmsTxtLines.join('\n'), 'utf8')

// Write public/llms-full.txt (complete single-file context for AI Agents)
const llmsFullParts = [
  `# ${SITE_META.cnName} — Complete AI Agent Reference (llms-full.txt)`,
  '',
  gettingStartedMd,
  '---',
  '',
  foundationsMd,
  '---',
  '',
  selectionGuideMd,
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
  const lines = []
  lines.push(`## ${comp.title} (${comp.cnTitle}) — \`@glaze/${comp.slug}\``)
  lines.push('')
  lines.push(`${comp.description}`)
  lines.push(`- Install: \`npx shadcn@latest add @glaze/${comp.slug}\``)
  lines.push(`- Import: \`import { ${comp.api.exportedComponents.join(', ') || comp.title} } from '@/components/ui/${comp.slug}'\``)
  if (comp.baseUiUrl) lines.push(`- Base UI: \`${comp.baseUiPackage}\` (${comp.baseUiUrl})`)
  if (comp.registryDependencies.length) {
    lines.push(`- Registry Deps: ${comp.registryDependencies.join(', ')}`)
  }
  if (comp.guidance?.whenToUse?.length) {
    lines.push(`- When to use: ${comp.guidance.whenToUse.join('；')}`)
  }
  if (comp.guidance?.alternatives?.length) {
    lines.push(
      `- Alternatives: ${comp.guidance.alternatives.map((a) => `${a.title} (${a.when})`).join('；')}`,
    )
  }
  if (comp.guidance?.accessibility?.keys?.length) {
    lines.push(
      `- Keys: ${comp.guidance.accessibility.keys.map((k) => `\`${k.key}\` ${k.desc}`).join(' · ')}`,
    )
  }
  for (const sec of comp.api.sections) {
    if (sec.props.length > 0) {
      lines.push(`\n**${sec.name} Props:**`)
      for (const p of sec.props) {
        const req = p.required ? ' (required)' : ''
        const def = p.defaultValue ? ` = ${p.defaultValue}` : ''
        const desc = p.description ? ` — ${p.description}` : ''
        lines.push(`- \`${p.name}: ${p.type}\`${def}${req}${desc}`)
      }
    }
  }
  if (comp.dataAttributes?.length) {
    lines.push(
      `\n**Data Attributes:** ${comp.dataAttributes.map((d) => `\`${d.attr}\` (${d.desc})`).join(', ')}`,
    )
  }
  lines.push('')
  llmsFullParts.push(lines.join('\n'))
}
fs.writeFileSync(path.join(ROOT, 'public/llms-full.txt'), llmsFullParts.join('\n'), 'utf8')

console.log(
  `Built shadcn registry: ${registryItems.length} items -> registry.json & public/r/*.json`,
)
console.log(
  `Generated API metadata -> src/docs/generated/{components,cards,blocks,pages}-api.json`,
)
console.log(
  `Generated AI Agent docs -> public/llms.txt, public/llms-full.txt & ${COMPONENTS_CATALOG.length + 7} markdown files under public/llms/`,
)
