/**
 * Delegated click handlers for the static (non-React) docs widgets:
 *
 * - `[data-copy-code]`   copy the `<pre>` of the enclosing `[data-code-block]`
 * - `[data-copy-url]`    fetch a same-origin text file (e.g. `/llms/components/x.md`) and copy it
 * - `[data-cli-pm]`      switch the package-manager prefix of the enclosing `[data-cli]`
 * - `[data-cli-copy]`    copy the full command of the enclosing `[data-cli]`
 *
 * Bound once on `document`, so it keeps working across `<ClientRouter />` navigations.
 * Loaded by `DocsLayout.astro`, once for all of them.
 */
const STATUS_MS = 1600
const timers = new WeakMap<HTMLElement, number>()

function flashStatus(button: HTMLElement, status: 'copied' | 'failed') {
  const label = button.querySelector<HTMLElement>('[data-copy-label]')
  if (label) {
    label.dataset.labelIdle ??= label.textContent ?? ''
    label.textContent = (status === 'copied' ? label.dataset.labelCopied : label.dataset.labelFailed) ?? ''
  }
  button.dataset.copyStatus = status
  // A second click restarts the countdown instead of being cut short by the first one
  window.clearTimeout(timers.get(button))
  timers.set(
    button,
    window.setTimeout(() => {
      delete button.dataset.copyStatus
      if (label) label.textContent = label.dataset.labelIdle ?? ''
    }, STATUS_MS),
  )
}

async function copy(source: string | Promise<string>, button: HTMLElement) {
  try {
    await navigator.clipboard.writeText(await source)
    flashStatus(button, 'copied')
  } catch {
    // Clipboard unavailable (insecure context, permission denied) or the file failed to load
    flashStatus(button, 'failed')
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
    const text = fetch(copyUrl.dataset.copyUrl).then((res) =>
      res.ok ? res.text() : Promise.reject(new Error(`HTTP ${res.status}`)),
    )
    void copy(text, copyUrl)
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
