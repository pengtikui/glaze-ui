/**
 * Finishes the Markdown rendered by `MarkdownBody.astro`: code blocks get the header with the copy
 * button (wired by `copy-actions.ts`), wide tables get a horizontal scroller.
 */
function enhanceMarkdown() {
  const template = document.querySelector<HTMLTemplateElement>('template[data-md-code-frame]')

  document.querySelectorAll<HTMLElement>('.docs-prose pre.astro-code').forEach((pre) => {
    if (!template || pre.closest('[data-code-block]')) return
    const frame = (template.content.cloneNode(true) as DocumentFragment).firstElementChild
    const lang = frame?.querySelector('[data-md-code-lang]')
    const body = frame?.querySelector('.docs-codeblock-body')
    if (!frame || !lang || !body) return
    lang.textContent = pre.dataset.language ?? 'code'
    pre.replaceWith(frame)
    body.append(pre)
  })

  // `.typeset-scroll` is defined in typeset.css
  document.querySelectorAll('.docs-prose table').forEach((table) => {
    if (table.parentElement?.classList.contains('typeset-scroll')) return
    const scroller = document.createElement('div')
    scroller.className = 'typeset-scroll'
    table.replaceWith(scroller)
    scroller.append(table)
  })
}

// Fires on the first load and after every `<ClientRouter />` navigation
document.addEventListener('astro:page-load', enhanceMarkdown)
