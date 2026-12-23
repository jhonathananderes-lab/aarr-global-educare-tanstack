// Runs the original page scripts (brand.js, aarr-data.js, inline scripts) with
// the same lifecycle a full page load would give them: everything a script
// registers on window/document/timers/observers is tracked and undone when the
// route unmounts, so each navigation behaves like a fresh page load.

import type { PageScript } from './types'

type Resource =
  | { t: 'listener'; target: EventTarget; type: string; fn: EventListenerOrEventListenerObject; opts: boolean | AddEventListenerOptions | undefined }
  | { t: 'timeout' | 'interval' | 'raf'; id: number }
  | { t: 'observer'; obs: { disconnect(): void } }
  | { t: 'node'; node: Element }

export class ScriptSandbox {
  private resources: Resource[] = []
  private disposed = false
  private chain: Promise<void> = Promise.resolve()
  private readonly sourceCache = new Map<string, string>()

  /** Queue scripts; they execute in order, one after another. */
  run(scripts: PageScript[]): void {
    for (const script of scripts) {
      this.chain = this.chain.then(() => this.runOne(script))
    }
  }

  dispose(): void {
    this.disposed = true
    for (const r of this.resources) {
      try {
        if (r.t === 'listener') r.target.removeEventListener(r.type, r.fn, r.opts)
        else if (r.t === 'timeout') clearTimeout(r.id)
        else if (r.t === 'interval') clearInterval(r.id)
        else if (r.t === 'raf') cancelAnimationFrame(r.id)
        else if (r.t === 'observer') r.obs.disconnect()
        else if (r.t === 'node') r.node.remove()
      } catch {
        /* ignore */
      }
    }
    this.resources = []
  }

  private async runOne(script: PageScript): Promise<void> {
    if (this.disposed) return
    let code: string
    if (script.kind === 'src') {
      try {
        code = await this.fetchSource(script.src)
      } catch {
        return
      }
    } else {
      code = script.code
    }
    if (this.disposed) return
    this.execute(code)
  }

  private async fetchSource(src: string): Promise<string> {
    const cached = this.sourceCache.get(src)
    if (cached != null) return cached
    const res = await fetch(src)
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${src}`)
    const text = await res.text()
    this.sourceCache.set(src, text)
    return text
  }

  private execute(code: string): void {
    const captured: Resource[] = []
    const w = window as unknown as Record<string, unknown>
    const orig = {
      addEventListener: EventTarget.prototype.addEventListener,
      // native timer/RAF functions must be called with window as `this`
      setTimeout: window.setTimeout.bind(window),
      setInterval: window.setInterval.bind(window),
      raf: window.requestAnimationFrame.bind(window),
      MutationObserver: window.MutationObserver,
      IntersectionObserver: window.IntersectionObserver,
      ResizeObserver: window.ResizeObserver,
    }
    const trackedTargets = new WeakSet<EventTarget>([
      window,
      document,
      document.body,
      document.documentElement,
    ])

    EventTarget.prototype.addEventListener = function (
      this: EventTarget,
      type: string,
      fn: EventListenerOrEventListenerObject | null,
      opts?: boolean | AddEventListenerOptions,
    ) {
      if (fn && trackedTargets.has(this)) {
        captured.push({ t: 'listener', target: this, type, fn, opts })
      }
      return orig.addEventListener.call(this, type, fn, opts)
    }

    w.setTimeout = function (fn: TimerHandler, ms?: number, ...args: unknown[]) {
      const id = orig.setTimeout(fn, ms, ...args)
      captured.push({ t: 'timeout', id })
      return id
    }
    w.setInterval = function (fn: TimerHandler, ms?: number, ...args: unknown[]) {
      const id = orig.setInterval(fn, ms, ...args)
      captured.push({ t: 'interval', id })
      return id
    }
    w.requestAnimationFrame = function (fn: FrameRequestCallback) {
      const id = orig.raf(fn)
      captured.push({ t: 'raf', id })
      return id
    }

    const patchObserver = (name: 'MutationObserver' | 'IntersectionObserver' | 'ResizeObserver') => {
      const Orig = orig[name] as any
      if (!Orig) return
      w[name] = class extends Orig {
        constructor(...args: any[]) {
          super(...args)
          captured.push({ t: 'observer', obs: this as unknown as { disconnect(): void } })
        }
      }
    }
    patchObserver('MutationObserver')
    patchObserver('IntersectionObserver')
    patchObserver('ResizeObserver')

    const headBefore = new Set<Element>(Array.from(document.head.children))
    const bodyBefore = new Set<Element>(Array.from(document.body.children))

    try {
      // Same global scope a classic <script> would get.
      new Function(code).call(window)
    } catch (err) {
      console.warn('[mirror] script error:', err)
    } finally {
      EventTarget.prototype.addEventListener = orig.addEventListener
      w.setTimeout = orig.setTimeout
      w.setInterval = orig.setInterval
      w.requestAnimationFrame = orig.raf
      w.MutationObserver = orig.MutationObserver
      w.IntersectionObserver = orig.IntersectionObserver
      w.ResizeObserver = orig.ResizeObserver

      for (const el of Array.from(document.head.children)) {
        if (!headBefore.has(el)) captured.push({ t: 'node', node: el })
      }
      for (const el of Array.from(document.body.children)) {
        if (!bodyBefore.has(el)) captured.push({ t: 'node', node: el })
      }
      this.resources.push(...captured)
    }
  }
}
