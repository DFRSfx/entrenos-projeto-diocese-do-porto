<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface Props {
  /** Cell size in px. The hairlines and the lit cells share it. */
  cell?: number
  /** How far from the pointer a cell can still catch light, in cells. */
  reach?: number
  /** How many cells light on their own each beat, so the grid is never dead. */
  ambient?: number
  /** A lid, so a fast sweep cannot light the whole field at once. */
  maxLit?: number
  /** Elements whose lines of text the light holds back from */
  avoid?: string
  /** Whether the grid pulse should stay fixed covering the entire window across all pages */
  fixed?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  cell: 28,
  reach: 2.5,
  ambient: 2,
  maxLit: 180,
  avoid: 'h1, h2, h3, h4, h5, h6, p, a, button, label, figcaption, blockquote, [data-grid-avoid], .card-content-overlay, .lz-text, .site-header',
  fixed: true
})

const box = ref<HTMLDivElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)

/** Tons roxos e ametista da identidade do EntreNós */
const HUE_TOP = 275
const HUE_SPAN = 35
const TINTS = [86, 78, 70, 62, 54]
const TINTS_DARK = [70, 62, 55, 48, 40]

/** 
 * Quando passa por trás de um texto, fica completamente invisível (0 de opacidade)
 * garantindo que todo o texto seja lido com máxima clareza e sem qualquer interferência.
 */
const FAINT = 0.0
const FADE = 2.5
const PAD = 10
const FADE_IN = 160
const FADE_OUT = 750

type Cell = {
  col: number
  row: number
  colour: string
  dim: number
  born: number
  until: number
}

const easeOut = (t: number) => 1 - (1 - t) ** 2
const easeIn = (t: number) => t * t

let cleanup: (() => void) | null = null

onMounted(() => {
  const el = box.value
  const paper = canvas.value
  const ctx = paper?.getContext('2d')
  if (!el || !paper || !ctx) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  let cols = 1
  let rows = 1
  let width = 0
  let height = 0
  let clear: DOMRect[] = []
  let tints = TINTS
  const cells = new Map<string, Cell>()

  const probe = document.createElement('canvas').getContext('2d', {
    willReadFrequently: true
  })

  const readTheme = () => {
    if (!probe) return
    probe.clearRect(0, 0, 1, 1)
    probe.fillStyle = getComputedStyle(el).color || '#1e1b4b'
    probe.fillRect(0, 0, 1, 1)
    const [r, g, b] = probe.getImageData(0, 0, 1, 1).data
    const light = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.5
    tints = light ? TINTS_DARK : TINTS
  }

  const measureText = () => {
    const nodes = document.querySelectorAll(props.avoid)
    const viewH = window.innerHeight
    const viewW = window.innerWidth
    clear = []

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i]
      const rect = node.getBoundingClientRect()
      
      // Apenas processar elementos próximos do viewport
      if (rect.width <= 0 || rect.height <= 0 || rect.bottom < -40 || rect.top > viewH + 40 || rect.right < -40 || rect.left > viewW + 40) {
        continue
      }

      clear.push(
        new DOMRect(
          rect.left - PAD,
          rect.top - PAD,
          rect.width + PAD * 2,
          rect.height + PAD * 2
        )
      )
    }
  }

  const measure = () => {
    width = props.fixed ? window.innerWidth : el.clientWidth
    height = props.fixed ? window.innerHeight : el.clientHeight
    cols = Math.max(1, Math.ceil(width / props.cell))
    rows = Math.max(1, Math.ceil(height / props.cell))
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    paper.width = Math.round(width * dpr)
    paper.height = Math.round(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    readTheme()
    measureText()
    wake()
  }

  const brightness = (col: number, row: number) => {
    const x = col * props.cell + props.cell / 2
    const y = row * props.cell + props.cell / 2
    let nearest = Number.POSITIVE_INFINITY

    for (let i = 0; i < clear.length; i++) {
      const r = clear[i]
      const dx = Math.max(r.left - x, 0, x - r.right)
      const dy = Math.max(r.top - y, 0, y - r.bottom)
      const dist = Math.hypot(dx, dy)
      if (dist < nearest) {
        nearest = dist
        if (nearest === 0) break
      }
    }

    if (nearest === 0) return 0
    if (nearest === Number.POSITIVE_INFINITY) return 1

    const span = FADE * props.cell
    if (nearest >= span) return 1
    return FAINT + (1 - FAINT) * (nearest / span)
  }

  const ink = (row: number) => {
    const t = rows > 1 ? Math.min(1, row / (rows - 1)) : 0
    const hue = (((HUE_TOP - t * HUE_SPAN) % 360) + 360) % 360
    const tint = tints[Math.floor(Math.random() * tints.length)]
    return `hsl(${Math.round(hue)} 85% ${tint}%)`
  }

  let frame = 0
  const draw = (now: number) => {
    frame = 0
    ctx.clearRect(0, 0, width, height)
    for (const [key, c] of cells) {
      let alpha: number
      if (now < c.until) {
        alpha = easeOut(Math.min(1, (now - c.born) / FADE_IN))
      } else {
        const t = (now - c.until) / FADE_OUT
        if (t >= 1) {
          cells.delete(key)
          continue
        }
        alpha = 1 - easeIn(t)
      }

      const finalAlpha = alpha * c.dim
      if (finalAlpha <= 0.01) continue

      ctx.globalAlpha = finalAlpha
      ctx.fillStyle = c.colour
      ctx.fillRect(
        c.col * props.cell + 1,
        c.row * props.cell + 1,
        props.cell - 1,
        props.cell - 1
      )
    }
    ctx.globalAlpha = 1
    if (cells.size > 0) frame = requestAnimationFrame(draw)
  }

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(draw)
  }

  const light = (col: number, row: number, hold: number) => {
    if (col < 0 || row < 0 || col >= cols || row >= rows) return
    if (cells.size >= props.maxLit) return

    const dim = brightness(col, row)
    if (dim <= 0.02) return

    const key = `${col},${row}`
    const now = performance.now()
    const lit = cells.get(key)
    if (lit && now < lit.until) return
    let born = now
    if (lit) {
      const faded = 1 - easeIn(Math.min(1, (now - lit.until) / FADE_OUT))
      born = now - (1 - Math.sqrt(1 - faded)) * FADE_IN
    }
    cells.set(key, {
      col,
      row,
      colour: lit?.colour ?? ink(row),
      dim,
      born,
      until: now + hold
    })
    wake()
  }

  let pending = 0
  let at: { x: number; y: number } | null = null
  const paint = () => {
    pending = 0
    if (!at) return
    const cx = Math.floor(at.x / props.cell)
    const cy = Math.floor(at.y / props.cell)
    const span = Math.ceil(props.reach)
    for (let dy = -span; dy <= span; dy++) {
      for (let dx = -span; dx <= span; dx++) {
        const away = Math.hypot(dx, dy)
        if (away > props.reach) continue
        if (Math.random() > 1 - away / (props.reach + 0.6)) continue
        light(cx + dx, cy + dy, 260 + Math.random() * 900)
      }
    }
  }

  const onMove = (event: PointerEvent) => {
    const bounds = el.getBoundingClientRect()
    at = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
    if (!pending) pending = requestAnimationFrame(paint)
  }

  let scrollThrottle = 0
  const onScroll = () => {
    if (!scrollThrottle) {
      scrollThrottle = requestAnimationFrame(() => {
        scrollThrottle = 0
        measureText()
        for (const c of cells.values()) {
          c.dim = brightness(c.col, c.row)
        }
      })
    }
  }

  let beat = 0
  const drift = () => {
    beat = window.setTimeout(drift, 1400 + Math.random() * 1800)
    if (document.hidden) return
    for (let i = 0; i < props.ambient; i++) {
      light(
        Math.floor(Math.random() * cols),
        Math.floor(Math.random() * rows),
        900 + Math.random() * 1600
      )
    }
  }
  beat = window.setTimeout(drift, 500)

  window.addEventListener('resize', measure, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })

  let recheck = 0
  const copy = new MutationObserver(() => {
    if (!recheck) {
      recheck = requestAnimationFrame(() => {
        recheck = 0
        measureText()
      })
    }
  })
  copy.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  })

  measure()
  document.fonts?.ready.then(measureText).catch(() => {})
  window.addEventListener('pointermove', onMove, { passive: true })

  cleanup = () => {
    window.removeEventListener('resize', measure)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('pointermove', onMove)
    copy.disconnect()
    cancelAnimationFrame(recheck)
    cancelAnimationFrame(frame)
    cancelAnimationFrame(pending)
    cancelAnimationFrame(scrollThrottle)
    window.clearTimeout(beat)
  }
})

onUnmounted(() => {
  cleanup?.()
})
</script>

<template>
  <div
    ref="box"
    class="grid-pulse-root"
    :class="{ 'is-fixed': fixed }"
    aria-hidden="true"
  >
    <canvas ref="canvas" class="grid-pulse-canvas"></canvas>
  </div>
</template>

<style scoped>
.grid-pulse-root {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.grid-pulse-root.is-fixed {
  position: fixed;
  width: 100vw;
  height: 100vh;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.grid-pulse-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
</style>
