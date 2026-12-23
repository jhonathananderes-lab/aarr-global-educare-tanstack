// Applies the original page's <body> attributes (class, style, data-theme, ...)
// exactly as the static page had them.

let ownedKeys = new Set<string>()

export function applyBodyAttrs(attrs: Record<string, string>): void {
  const keys = new Set(Object.keys(attrs))
  for (const key of ownedKeys) {
    if (!keys.has(key)) document.body.removeAttribute(key)
  }
  for (const [key, value] of Object.entries(attrs)) {
    document.body.setAttribute(key, value)
  }
  ownedKeys = keys
}
