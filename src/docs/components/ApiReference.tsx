import { ArrowSquareOut, Cube, Link as LinkIcon, Package } from '@phosphor-icons/react'
import { HueTag } from '@/components/ui/hue-tag'
import { DEFAULT_LOCALE, localizePath, pickLocale, type Locale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'
import type { ComponentDocMeta } from '@/docs/data/site'

export interface ApiReferenceProps {
  component: ComponentDocMeta
  locale?: Locale
}

export function ApiReference({ component, locale = DEFAULT_LOCALE }: ApiReferenceProps) {
  const ui = getUi(locale)
  const { api, dataAttributes, cssVars, baseUiUrl, baseUiPackage, dependencies, registryDependencies } =
    component

  return (
    <section id="api-reference" className="flex flex-col gap-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-glaze-n100 pb-2.5">
        <h2 className="m-0 font-glaze-display text-xl font-semibold text-glaze-n900">
          API
        </h2>
        {baseUiUrl && (
          <a
            href={baseUiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-glaze-accent-50 px-3 py-1 text-xs font-medium text-glaze-accent-700 no-underline transition-colors hover:bg-glaze-accent-100"
          >
            <span>{baseUiPackage}</span>
            <ArrowSquareOut size={13} weight="bold" />
          </a>
        )}
      </div>

      {api.exportedComponents.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {api.exportedComponents.map((part) => (
            <span
              key={part}
              className="inline-flex items-center gap-1.5 rounded-full bg-glaze-n0 px-3 py-1 font-glaze-mono text-xs font-medium text-glaze-n800 shadow-glaze-subtle"
            >
              <Cube size={13} className="text-glaze-n500" />
              {part}
            </span>
          ))}
        </div>
      )}

      {api.sections.map((sec) => (
        <div key={sec.name} className="flex flex-col gap-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3
              id={`api-${sec.name.toLowerCase()}`}
              className="m-0 font-glaze-mono text-base font-semibold text-glaze-n900"
            >
              {`<${sec.name} />`}
            </h3>
            {sec.extends && (
              <span className="font-glaze-mono text-2xs text-glaze-n600">
                extends {sec.extends}
              </span>
            )}
          </div>

          {sec.props.length > 0 ? (
            <div className="overflow-x-auto rounded-tile bg-glaze-n0 shadow-glaze-tile">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-glaze-n150 text-xs font-medium text-glaze-n600">
                    <th className="px-4 py-2.5">{ui.componentPage.apiProp}</th>
                    <th className="px-4 py-2.5">{ui.componentPage.apiType}</th>
                    <th className="px-4 py-2.5">{ui.componentPage.apiDefault}</th>
                    <th className="px-4 py-2.5">{ui.componentPage.apiDescription}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-glaze-n50">
                  {sec.props.map((prop) => (
                    <tr key={prop.name} className="align-top hover:bg-glaze-n25">
                      <td className="px-4 py-2.5 whitespace-nowrap">
                        <code className="rounded-thumb bg-glaze-accent-50 px-1.5 py-0.5 font-glaze-mono text-xs font-medium text-glaze-accent-700">
                          {prop.name}
                        </code>
                        {prop.required && (
                          <span className="ml-1 text-2xs font-medium text-glaze-coral-500">*</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5">
                        <code className="font-glaze-mono text-xs text-glaze-n700 break-words">
                          {prop.type}
                        </code>
                      </td>
                      <td className="px-4 py-2.5 whitespace-nowrap">
                        {prop.defaultValue ? (
                          <code className="rounded-thumb bg-glaze-n50 px-1.5 py-0.5 font-glaze-mono text-xs text-glaze-n900">
                            {prop.defaultValue}
                          </code>
                        ) : (
                          <span className="text-glaze-n500">—</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5 text-glaze-n700">
                        {(locale === 'zh-CN' && prop.descriptionZh) || prop.description || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-tile bg-glaze-n0 px-5 py-4 text-sm text-glaze-n600 shadow-glaze-tile">
              {ui.componentPage.apiExtendsFallback}
              {baseUiUrl && (
                <>
                  {' · '}
                  <a
                    href={baseUiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-glaze-accent-700 no-underline hover:underline"
                  >
                    Base UI API →
                  </a>
                </>
              )}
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
            <div key={iface.name} className="overflow-x-auto rounded-tile bg-glaze-n0 shadow-glaze-tile">
              <div className="border-b border-glaze-n150 px-4 py-2 font-glaze-mono text-xs font-medium text-glaze-n900">
                {iface.name}
              </div>
              <table className="w-full border-collapse text-left text-sm">
                <tbody className="divide-y divide-glaze-n50">
                  {iface.props.map((p) => (
                    <tr key={p.name}>
                      <td className="w-44 px-4 py-2 font-glaze-mono text-xs font-medium text-glaze-accent-700">
                        {p.name}
                        {p.required ? '*' : '?'}
                      </td>
                      <td className="px-4 py-2 font-glaze-mono text-xs text-glaze-n700">
                        {p.type}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}

      {api.typeAliases.length > 0 && (
        <div className="flex flex-col gap-1.5 rounded-tile bg-glaze-n0 p-5 shadow-glaze-tile">
          {api.typeAliases.map((t) => (
            <div key={t.name} className="flex flex-wrap items-baseline gap-2 text-xs">
              <code className="font-glaze-mono font-medium text-glaze-accent-700">{t.name}</code>
              <span className="text-glaze-n500">=</span>
              <code className="font-glaze-mono text-glaze-n700">{t.definition}</code>
            </div>
          ))}
        </div>
      )}

      {dataAttributes.length > 0 && (
        <div id="data-attributes" className="flex flex-col gap-2.5">
          <h3 className="m-0 text-sm font-semibold text-glaze-n900">Data Attributes</h3>
          <div className="overflow-x-auto rounded-tile bg-glaze-n0 shadow-glaze-tile">
            <table className="w-full border-collapse text-left text-sm">
              <tbody className="divide-y divide-glaze-n50">
                {dataAttributes.map((da) => (
                  <tr key={da.attr}>
                    <td className="w-56 px-4 py-2.5">
                      <code className="rounded-thumb bg-glaze-n50 px-1.5 py-0.5 font-glaze-mono text-xs font-medium text-glaze-n800">
                        {da.attr}
                      </code>
                    </td>
                    <td className="px-4 py-2.5 text-glaze-n700">
                      {pickLocale(locale, da.desc, da.descEn)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
                className="rounded-full bg-glaze-n0 px-3 py-1 font-glaze-mono text-xs font-medium text-glaze-n800 shadow-glaze-subtle"
              >
                {cv}
              </code>
            ))}
          </div>
        </div>
      )}

      <div id="registry-dependencies" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-tile bg-glaze-n0 p-5 shadow-glaze-tile">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-glaze-n600">
            <Package size={14} /> NPM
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

        <div className="flex flex-col gap-2 rounded-tile bg-glaze-n0 p-5 shadow-glaze-tile">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-glaze-n600">
            <LinkIcon size={14} /> Registry
          </span>
          <div className="flex flex-wrap gap-1.5">
            {registryDependencies.length > 0 ? (
              registryDependencies.map((d) => {
                const slug = d.replace(/^@glaze\//, '')
                const isUi = !['style', 'tokens', 'motion', 'theme', 'topology', 'social', 'social-icons', 'finance', 'glaze-icon'].includes(slug) && !slug.startsWith('icon-')
                return isUi ? (
                  <a key={d} href={localizePath(`/docs/components/${slug}`, locale)} className="no-underline">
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
              <span className="text-xs text-glaze-n600">—</span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
