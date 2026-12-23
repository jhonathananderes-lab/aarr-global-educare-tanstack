import { useEffect } from 'react'
import { createRootRoute, Outlet, useRouter, useRouterState } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
})

function RootComponent() {
  const router = useRouter()
  const href = useRouterState({ select: (s) => s.location.href })

  // Client-side navigation for the original plain <a> tags, without touching
  // their markup. External links, hash links and modified clicks pass through.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const target = e.target as Element | null
      const a = target?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a) return
      if (a.target && a.target !== '_self') return
      if (a.hasAttribute('download')) return
      const hrefAttr = a.getAttribute('href') || ''
      if (!hrefAttr || hrefAttr.startsWith('#') || /^(mailto:|tel:|javascript:|data:|blob:)/i.test(hrefAttr)) return
      let url: URL
      try {
        url = new URL(a.href, window.location.href)
      } catch {
        return
      }
      if (url.origin !== window.location.origin) return
      e.preventDefault()
      router.history.push(url.pathname + url.search + url.hash)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [router])

  // Behave like a page load: jump to hash targets, otherwise start at the top.
  useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      const target = decodeURIComponent(hash.slice(1))
      const el = document.getElementById(target)
      if (el) {
        el.scrollIntoView()
        // brand.js adjusts layout shortly after mount; land on the final position.
        const t = setTimeout(() => document.getElementById(target)?.scrollIntoView(), 1500)
        return () => clearTimeout(t)
      }
    }
    window.scrollTo(0, 0)
  }, [href])

  return <Outlet />
}

function NotFoundComponent() {
  return (
    <div style={{ padding: '4rem 2rem', fontFamily: 'system-ui, sans-serif', textAlign: 'center' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Page not found</h1>
      <p style={{ marginBottom: '1.5rem' }}>The page you are looking for does not exist.</p>
      <a href="/" style={{ color: '#0645d7', textDecoration: 'underline' }}>
        Go back home
      </a>
    </div>
  )
}
