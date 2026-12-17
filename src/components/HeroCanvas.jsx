import { useEffect, useRef } from 'react'

// Scales every dot and line. 1 = original size, 1.5 = a clear step up.
const SIZE = 1.5

const SECTION_SELECTOR = '.hero, .ticker, .section-paper, .section-dark, .contact'

const toneOf = (el) => {
  if (el.classList.contains('section-paper')) return 'paper'
  if (el.classList.contains('contact')) return 'accent'
  return 'dark'
}

// One fixed canvas behind the whole page. Each section is drawn in a colour that
// reads on its own background (cream on dark, ink on paper and orange).
export default function HeroCanvas({ enabled, theme = 'dark' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!enabled) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      return undefined
    }

    const palette = {
      dark: theme === 'light'
        ? { rgb: '17, 17, 15', line: 0.09, dot: 0.28, hot: '255, 91, 54', mouse: 0.34 }
        : { rgb: '242, 239, 231', line: 0.055, dot: 0.28, hot: '255, 91, 54', mouse: 0.32 },
      paper: { rgb: '17, 17, 15', line: 0.1, dot: 0.3, hot: '255, 91, 54', mouse: 0.34 },
      accent: { rgb: '17, 17, 15', line: 0.18, dot: 0.4, hot: '17, 17, 15', mouse: 0.4 },
    }

    let width = 0
    let height = 0
    let raf = 0
    let nodes = []
    let sections = []
    const mouse = { x: -1000, y: -1000, active: false }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(22, Math.min(74, Math.round((width * height) / 26000)))
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        hot: i % 9 === 0,
        r: (i % 9 === 0 ? 2 : 1) * SIZE,
      }))
      sections = Array.from(document.querySelectorAll(SECTION_SELECTOR)).map((el) => ({ el, tone: toneOf(el) }))
    }

    const onMove = (event) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
      mouse.active = true
    }
    const onLeave = () => { mouse.active = false }

    const step = () => {
      for (const node of nodes) {
        node.x += node.vx
        node.y += node.vy
        if (node.x < -10) node.x = width + 10
        if (node.x > width + 10) node.x = -10
        if (node.y < -10) node.y = height + 10
        if (node.y > height + 10) node.y = -10
        if (mouse.active) {
          const dx = node.x - mouse.x
          const dy = node.y - mouse.y
          const distance = Math.hypot(dx, dy)
          if (distance < 120 && distance > 0) {
            node.x += (dx / distance) * 0.35
            node.y += (dy / distance) * 0.35
          }
        }
      }
    }

    const links = []
    const buildLinks = () => {
      links.length = 0
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const distance = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y)
          if (distance < 145) links.push([nodes[i], nodes[j], 1 - distance / 145])
        }
      }
    }

    const paintRegion = (tone) => {
      const p = palette[tone]
      ctx.lineWidth = 0.7 * SIZE
      for (const [a, b, f] of links) {
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.strokeStyle = `rgba(${p.rgb}, ${p.line * f})`
        ctx.stroke()
      }
      for (const node of nodes) {
        if (mouse.active) {
          const distance = Math.hypot(node.x - mouse.x, node.y - mouse.y)
          if (distance < 180) {
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.strokeStyle = `rgba(${p.hot}, ${p.mouse * (1 - distance / 180)})`
            ctx.lineWidth = 0.8 * SIZE
            ctx.stroke()
          }
        }
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2)
        ctx.fillStyle = node.hot ? `rgba(${p.hot}, 0.65)` : `rgba(${p.rgb}, ${p.dot})`
        ctx.fill()
      }
    }

    const draw = () => {
      step()
      buildLinks()
      ctx.clearRect(0, 0, width, height)
      for (const { el, tone } of sections) {
        const rect = el.getBoundingClientRect()
        if (rect.bottom <= 0 || rect.top >= height) continue
        ctx.save()
        ctx.beginPath()
        ctx.rect(0, Math.max(rect.top, 0), width, Math.min(rect.bottom, height) - Math.max(rect.top, 0))
        ctx.clip()
        paintRegion(tone)
        ctx.restore()
      }
      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, theme])

  return <canvas ref={canvasRef} className="network-canvas" aria-hidden="true" />
}