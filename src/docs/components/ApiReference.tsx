import { ArrowSquareOutIcon, CubeIcon, LinkIcon, PackageIcon } from '@phosphor-icons/react'
import { HueTag } from '@/components/ui/hue-tag'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { LinkButton } from '@/docs/components/LinkButton'
import { DEFAULT_LOCALE, localizePath, pickLocale, type Locale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'
import type { ComponentDocMeta, InheritLinkDoc } from '@/docs/data/site'

export interface ApiReferenceProps {
  component: ComponentDocMeta
  /** Slugs that have their own page; other registry items (`style`, `tokens`…) are shown without a link */
  componentSlugs: ReadonlySet<string>
  locale?: Locale
}

/** Where a link to inherited props goes: the upstream page, another component page, or a part on this page. */
function inheritHref(
  link: InheritLinkDoc,
  sectionNames: ReadonlySet<string>,
  componentSlugs: ReadonlySet<string>,
  locale: Locale,
) {
  if (link.url) return link.url
  if (link.kind === 'glaze' && link.layer === 'ui' && link.slug && componentSlugs.has(link.slug)) {
    return localizePath(`/docs/components/${link.slug}`, locale)
  }
  if (link.kind === 'local' && sectionNames.has(link.label)) return `#api-${link.label.toLowerCase()}`
  return null
}

export function ApiReference({
  component,
  componentSlugs,
  locale = DEFAULT_LOCALE,
}: ApiReferenceProps) {
  const ui = getUi(locale)
  const sectionNames = new Set(component.api.sections.map((sec) => sec.name))
  const { api, dataAttributes, cssVars, baseUiUrl, baseUiPackage, dependencies, registryDependencies } =
    component

  return (
    <section id="api-reference" className="flex flex-col gap-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-glaze-n100 pb-2.5">
        <h2 className="m-0 font-glaze-display text-xl font-semibold text-glaze-n900">
          API
        </h2>
        {baseUiUrl && (
          <LinkButton href={baseUiUrl} external variant="soft" size="sm" className="h-7 gap-1.5">
            {baseUiPackage}
            <ArrowSquareOutIcon size={13} weight="bold" />
          </LinkButton>
        )}
      </div>

      {api.exportedComponents.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {api.exportedComponents.map((part) => (
            <HueTag
              key={part}
              tone="neutral"
              className="gap-1.5 bg-glaze-n0 font-glaze-mono text-xs text-glaze-n800 select-text"
            >
              <CubeIcon size={13} className="text-glaze-n500" />
              {part}
            </HueTag>
          ))}
        </div>
      )}

      {api.sections.map((sec) => (
        <div key={sec.name} className="flex flex-col gap-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3
              id={`api-${sec.name.toLowerCase()}`}
              className="m-0 font-glaze-mono text-base font-semibold text-glaze-n900 [overflow-wrap:anywhere]"
            >
              {`<${sec.name} />`}
            </h3>
            {sec.extends && (
              <span className="font-glaze-mono text-2xs text-glaze-n500">
                extends {sec.extends}
              </span>
            )}
          </div>

          {sec.inherits && sec.inherits.length > 0 && (
            <p className="m-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-sm text-glaze-n600">
              <span>{ui.componentPage.apiInherits}</span>
              {sec.inherits.map((link) => {
                const href = inheritHref(link, sectionNames, componentSlugs, locale)
                return href ? (
                  <a
                    key={`${link.kind}-${link.label}`}
                    href={href}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="font-glaze-mono text-xs font-medium text-glaze-accent-700 no-underline hover:underline"
                  >
                    {link.label}
                  </a>
                ) : (
                  <span key={`${link.kind}-${link.label}`} className="font-glaze-mono text-xs text-glaze-n700">
                    {link.label}
                  </span>
                )
              })}
            </p>
          )}

          {sec.props.length > 0 ? (
            <div className="overflow-hidden rounded-tile border border-glaze-hairline bg-glaze-n0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{ui.componentPage.apiProp}</TableHead>
                    <TableHead>{ui.componentPage.apiType}</TableHead>
                    <TableHead>{ui.componentPage.apiDefault}</TableHead>
                    <TableHead>{ui.componentPage.apiDescription}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sec.props.map((prop) => (
                    <TableRow key={prop.name}>
                      <TableCell className="align-top whitespace-nowrap">
                        <code className="rounded-thumb bg-glaze-accent-50 px-1.5 py-0.5 font-glaze-mono text-xs font-medium text-glaze-accent-700">
                          {prop.name}
                        </code>
                        {prop.required && (
                          <span className="ml-1 text-2xs font-medium text-glaze-coral-500">*</span>
                        )}
                      </TableCell>
                      <TableCell className="align-top">
                        <code className="font-glaze-mono text-xs text-glaze-n700 break-words">
                          {prop.type}
                        </code>
                      </TableCell>
                      <TableCell className="align-top whitespace-nowrap">
                        {prop.defaultValue ? (
                          <code className="rounded-thumb bg-glaze-n50 px-1.5 py-0.5 font-glaze-mono text-xs text-glaze-n900">
                            {prop.defaultValue}
                          </code>
                        ) : (
                          <span className="text-glaze-n500">—</span>
                        )}
                      </TableCell>
                      <TableCell className="align-top text-glaze-n700">
                        {(locale === 'zh-CN' && prop.descriptionZh) || prop.description || '—'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : sec.inherits && sec.inherits.length > 0 ? null : (
            <div className="rounded-tile border border-glaze-hairline bg-glaze-n0 px-5 py-4 text-sm text-glaze-n600">
              {ui.componentPage.apiExtendsFallback}
            </div>
          )}
        </div>
      ))}

      {api.helperInterfaces.length > 0 && (
        <div className="flex flex-col gap-3">
          <h3 id="api-types" className="m-0 text-sm font-semibold text-glaze-n900">
            Types
          </h3>
          {api.helperInterfaces.map((iface) => (
            <div key={iface.name} className="overflow-hidden rounded-tile border border-glaze-hairline bg-glaze-n0">
              <div className="border-b border-glaze-n150 px-4 py-2 font-glaze-mono text-xs font-medium text-glaze-n900">
                {iface.name}
              </div>
              <Table>
                <TableBody>
                  {iface.props.map((p) => (
                    <TableRow key={p.name}>
                      <TableCell className="align-top w-44 font-glaze-mono text-xs font-medium text-glaze-accent-700">
                        {p.name}
                        {p.required ? '*' : '?'}
                      </TableCell>
                      <TableCell className="align-top font-glaze-mono text-xs text-glaze-n700">
                        {p.type}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ))}
        </div>
      )}

      {api.typeAliases.length > 0 && (
        <div className="flex flex-col gap-1.5 rounded-tile border border-glaze-hairline bg-glaze-n0 p-5">
          {api.typeAliases.map((t) => (
            <div key={t.name} className="flex flex-wrap items-baseline gap-2 text-xs">
              <code className="font-glaze-mono font-medium text-glaze-accent-700">{t.name}</code>
              <span className="text-glaze-n500">=</span>
              <code className="font-glaze-mono text-glaze-n700 [overflow-wrap:anywhere]">{t.definition}</code>
            </div>
          ))}
        </div>
      )}

      {dataAttributes.length > 0 && (
        <div id="data-attributes" className="flex flex-col gap-2.5">
          <h3 className="m-0 text-sm font-semibold text-glaze-n900">Data Attributes</h3>
          <div className="overflow-hidden rounded-tile border border-glaze-hairline bg-glaze-n0">
            <Table>
              <TableBody>
                {dataAttributes.map((da) => (
                  <TableRow key={da.attr}>
                    <TableCell className="align-top w-56">
                      <code className="rounded-thumb bg-glaze-n50 px-1.5 py-0.5 font-glaze-mono text-xs font-medium text-glaze-n800">
                        {da.attr}
                      </code>
                    </TableCell>
                    <TableCell className="align-top text-glaze-n700">
                      {pickLocale(locale, da.desc, da.descEn)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

      {cssVars.length > 0 && (
        <div id="css-variables" className="flex flex-col gap-2">
          <h3 className="m-0 text-sm font-semibold text-glaze-n900">CSS Variables</h3>
          <div className="flex flex-wrap gap-1.5">
            {cssVars.map((cv) => (
              <code
                key={cv}
                className="rounded-full bg-glaze-n0 px-3 py-1 font-glaze-mono text-xs font-medium text-glaze-n800"
              >
                {cv}
              </code>
            ))}
          </div>
        </div>
      )}

      <div id="registry-dependencies" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-tile border border-glaze-hairline bg-glaze-n0 p-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-glaze-n500">
            <PackageIcon size={14} /> NPM
          </span>
          <div className="flex flex-wrap gap-1.5">
            {dependencies.length > 0 ? (
              dependencies.map((d) => (
                <HueTag key={d} tone="neutral" size="xs">
                  {d}
                </HueTag>
              ))
            ) : (
              <span className="text-xs text-glaze-n600">—</span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-tile border border-glaze-hairline bg-glaze-n0 p-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-glaze-n500">
            <LinkIcon size={14} /> Registry
          </span>
          <div className="flex flex-wrap gap-1.5">
            {registryDependencies.length > 0 ? (
              registryDependencies.map((d) => {
                const slug = d.replace(/^@glaze\//, '')
                const isComponent = componentSlugs.has(slug)
                return isComponent ? (
                  <a key={d} href={localizePath(`/docs/components/${slug}`, locale)} className="glaze-focus rounded-full no-underline">
                    <HueTag hue="accent" size="xs">
                      {d}
                    </HueTag>
                  </a>
                ) : (
                  <HueTag key={d} tone="neutral" size="xs">
                    {d}
                  </HueTag>
                )
              })
            ) : (
              <span className="text-xs text-glaze-n500">—</span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
