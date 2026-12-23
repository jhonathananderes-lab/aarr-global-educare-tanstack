// Keeps document.head in sync with the original page's <head>.
// Nodes are diffed across navigations so shared stylesheets are never removed,
// which avoids any flash of unstyled content.

let owned: Element[] = []

const signature = (el: Element) => el.outerHTML

// Shell-level tags we never duplicate (index.html already provides them).
const SKIP = (el: Element) =>
  el.tagName === 'META' &&
  (el.hasAttribute('charset') || el.getAttribute('name') === 'viewport')

export function syncHead(headHtml: string): void {
  const tpl = document.createElement('template')
  tpl.innerHTML = headHtml

  const desired: Element[] = []
  for (const node of Array.from(tpl.content.children)) {
    // Executable scripts run through ScriptSandbox; data scripts (JSON-LD) stay.
    const type = (node.getAttribute('type') || '').toLowerCase()
    if (node.tagName === 'SCRIPT' && (!type || type === 'module' || type === 'text/javascript')) continue
    if (node.tagName === 'TITLE') {
      document.title = node.textContent || ''
      continue
    }
    if (SKIP(node)) continue
    desired.push(node)
  }

  const desiredSigs = new Set(desired.map(signature))
  for (const el of owned) {
    if (!desiredSigs.has(signature(el))) el.remove()
  }

  const next: Element[] = []
  for (const node of desired) {
    const sig = signature(node)
    const existingOwned = owned.find((el) => signature(el) === sig)
    if (existingOwned) {
      next.push(existingOwned)
      continue
    }
    const existsElsewhere = Array.from(document.head.children).some(
      (el) => !el.hasAttribute('data-page-head') && signature(el) === sig,
    )
    if (existsElsewhere) continue
    node.setAttribute('data-page-head', '')
    document.head.appendChild(node)
    next.push(node)
  }
  owned = next
}
