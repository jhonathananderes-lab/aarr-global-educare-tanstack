// extract-pages.mjs - converts the mirrored static pages into TanStack Router
// route files + exact page data (head, body attrs, body markup, scripts).
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const APP = path.resolve(HERE, '..')
const SRC = path.resolve(APP, '..', 'site') // the mirrored original site
const DATA = path.join(APP, 'src', 'page-data')
const ROUTES = path.join(APP, 'src', 'routes')

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) walk(full, out)
    else if (e.name === 'index.html') out.push(full)
  }
  return out
}

function parseAttrs(str) {
  const attrs = {}
  for (const m of str.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    const name = m[1]
    if (name === '/') continue
    attrs[name] = m[2] ?? m[3] ?? m[4] ?? ''
  }
  return attrs
}

fs.rmSync(DATA, { recursive: true, force: true })
fs.mkdirSync(DATA, { recursive: true })

let count = 0
for (const file of walk(SRC)) {
  const rel = path.relative(SRC, file).split(path.sep).join('/')
  const urlPath = '/' + rel.replace(/index\.html$/, '')
  const html = fs.readFileSync(file, 'utf8')

  const headHtmlRaw = /<head[^>]*>([\s\S]*?)<\/head>/i.exec(html)?.[1] ?? ''
  const bodyAttrs = parseAttrs(/<body([^>]*)>/i.exec(html)?.[1] ?? '')
  let contentHtml = /<body[^>]*>([\s\S]*?)<\/body>/i.exec(html)?.[1] ?? ''

  const scripts = []
  const extractScripts = (markup) =>
    markup.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (full, attrStr, code) => {
      const attrs = parseAttrs(attrStr)
      const type = (attrs.type || '').toLowerCase()
      // Non-executable data blocks (JSON-LD etc.) stay in the markup untouched.
      if (type && type !== 'text/javascript' && type !== 'module') return full
      if (attrs.src) scripts.push({ kind: 'src', src: attrs.src })
      else if (code.trim()) scripts.push({ kind: 'inline', code })
      return ''
    })

  const headHtml = extractScripts(headHtmlRaw) // head scripts run first, like a page load
  contentHtml = extractScripts(contentHtml)

  const id = urlPath === '/' ? 'home' : urlPath.replace(/^\/|\/$/g, '').replace(/\//g, '-')
  fs.writeFileSync(
    path.join(DATA, id + '.json'),
    JSON.stringify({ path: urlPath, headHtml, bodyAttrs, contentHtml, scripts }, null, 1),
  )

  const segs = urlPath.split('/').filter(Boolean)
  const routeDir = path.join(ROUTES, ...segs)
  fs.mkdirSync(routeDir, { recursive: true })
  const up = '../'.repeat(segs.length + 1)

  let code
  if (urlPath === '/curriculum-boards/') {
    // Original page runs location.replace('/subjects/') - preserved as a redirect.
    code = `import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('${urlPath}')({
  beforeLoad: () => {
    throw redirect({ to: '/subjects/', replace: true })
  },
})
`
  } else {
    code = `import { createFileRoute } from '@tanstack/react-router'
import { MirroredPage } from '${up}components/MirroredPage'
import type { PageData } from '${up}lib/types'
import page from '${up}page-data/${id}.json'

export const Route = createFileRoute('${urlPath}')({
  component: Page,
})

function Page() {
  return <MirroredPage page={page as unknown as PageData} />
}
`
  }
  fs.writeFileSync(path.join(routeDir, 'index.tsx'), code)
  count++
}

console.log(`Extracted ${count} pages -> ${path.relative(APP, DATA)} and ${path.relative(APP, ROUTES)}`)
