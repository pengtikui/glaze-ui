/**
 * Delegated click handlers for the static (non-React) docs widgets:
 *
 * - `[data-copy-code]`   copy the `<pre>` of the enclosing `[data-code-block]`
 * - `[data-copy-url]`    fetch a same-origin text file (e.g. `/llms/components/x.md`) and copy it
 * - `[data-cli-pm]`      switch the package-manager prefix of the enclosing `[data-cli]`
 * - `[data-cli-copy]`    copy the full command of the enclosing `[data-cli]`
 *
 * Bound once on `document`, so it keeps working across `<ClientRouter />` navigations.
 */
const COPIED_MS = 1600

function flashCopied(button: HTMLElement) {
  const label = button.querySelector<HTMLElement>('[data-copy-label]')
  if (label && !label.dataset.labelIdle) label.dataset.labelIdle = label.textContent ?? ''
  button.dataset.copied = 'true'
  if (label?.dataset.labelDone) label.textContent = label.dataset.labelDone
  window.setTimeout(() => {
    delete button.dataset.copied
    if (label?.dataset.labelIdle) label.textContent = label.dataset.labelIdle
  }, COPIED_MS)
}

async function copy(text: string, button: HTMLElement) {
  try {
    await navigator.clipboard.writeText(text)
    flashCopied(button)
  } catch {
    // Clipboard unavailable (insecure context / permission denied): leave the button as is.
  }
}

function cliCommand(root: HTMLElement) {
  const prefix = root.querySelector<HTMLElement>('[data-cli-prefix]')?.textContent ?? ''
  return `${prefix} ${root.dataset.command ?? ''}`.trim()
}

function onClick(event: MouseEvent) {
  const target = event.target instanceof Element ? event.target : null
  if (!target) return

  const copyCode = target.closest<HTMLElement>('[data-copy-code]')
  if (copyCode) {
    const pre = copyCode.closest('[data-code-block]')?.querySelector('pre')
    if (pre) void copy((pre.textContent ?? '').trim(), copyCode)
    return
  }

  const copyUrl = target.closest<HTMLElement>('[data-copy-url]')
  if (copyUrl?.dataset.copyUrl) {
    void fetch(copyUrl.dataset.copyUrl)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((text) => copy(text, copyUrl))
      .catch(() => {})
    return
  }

  const pm = target.closest<HTMLElement>('[data-cli-pm]')
  if (pm) {
    const root = pm.closest<HTMLElement>('[data-cli]')
    if (!root) return
    root.querySelectorAll<HTMLElement>('[data-cli-pm]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button === pm))
    })
    const prefix = root.querySelector<HTMLElement>('[data-cli-prefix]')
    if (prefix) prefix.textContent = pm.dataset.prefix ?? ''
    return
  }

  const cliCopy = target.closest<HTMLElement>('[data-cli-copy]')
  if (cliCopy) {
    const root = cliCopy.closest<HTMLElement>('[data-cli]')
    if (root) void copy(cliCommand(root), cliCopy)
  }
}

document.addEventListener('click', onClick)
