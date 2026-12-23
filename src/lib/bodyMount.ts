// Mounts the exact original body markup as real DOM nodes, keeping the original
// top-level structure (header / main / footer stay direct children of <body>).

export interface MountedContent {
  remove(): void
}

export function mountBodyContent(contentHtml: string, before: Element | null): MountedContent {
  const tpl = document.createElement('template')
  tpl.innerHTML = contentHtml

  const nodes = Array.from(tpl.content.childNodes).map((n) => document.importNode(n, true))
  if (!nodes.length) return { remove() {} }

  const frag = document.createDocumentFragment()
  for (const node of nodes) frag.appendChild(node)
  document.body.insertBefore(frag, before)

  return {
    remove() {
      for (const node of nodes) node.remove()
    },
  }
}
