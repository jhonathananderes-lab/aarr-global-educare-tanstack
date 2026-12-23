import { useLayoutEffect } from 'react'
import type { PageData } from '../lib/types'
import { syncHead } from '../lib/headSync'
import { applyBodyAttrs } from '../lib/bodyAttrs'
import { mountBodyContent } from '../lib/bodyMount'
import { ScriptSandbox } from '../lib/scriptSandbox'

/**
 * Renders one mirrored page: the original <head> is synced, the original body
 * markup is mounted verbatim as real DOM, and the original scripts run with a
 * full-page-load lifecycle. React owns the lifecycle; the markup stays exact.
 */
export function MirroredPage({ page }: { page: PageData }) {
  useLayoutEffect(() => {
    syncHead(page.headHtml)
    applyBodyAttrs(page.bodyAttrs)
    const content = mountBodyContent(page.contentHtml, document.getElementById('root'))
    const sandbox = new ScriptSandbox()
    sandbox.run(page.scripts)
    return () => {
      sandbox.dispose()
      content.remove()
    }
  }, [page])

  return null
}
