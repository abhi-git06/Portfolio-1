import { useEffect, useRef } from 'react'

export default function HeroCanvas({ enabled }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas?.parentElement
    if (!canvas || !host) return

    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let raf = 0
    let nodes = []
    const mouse = { x: -1000, y: -1000, active: false }

    const resize = () => {
      const rect = host.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = width < 700 ? 26 : 52
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: i % 9 === 0 ? 2 : 1,
      }))
    }

    const onMove = (event) => {
      const rect = host.getBoundingClientRect()
      mouse.x = event.clientX - rect.left
      mouse.y = event.clientY - rect.top
      mouse.active = true
    }
    const onLeave = () => { mouse.active = false }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i]
        if (enabled) {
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

        for (let j = i + 1; j < nodes.length; j += 1) {
          const other = nodes[j]
          const distance = Math.hypot(node.x - other.x, node.y - other.y)
          if (distance < 145) {
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(other.x, other.y)
            ctx.strokeStyle = `rgba(242, 239, 231, ${0.055 * (1 - distance / 145)})`
            ctx.lineWidth = 0.7
            ctx.stroke()
          }
        }

        if (mouse.active) {
          const distance = Math.hypot(node.x - mouse.x, node.y - mouse.y)
          if (distance < 180) {
            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.strokeStyle = `rgba(255, 91, 54, ${0.32 * (1 - distance / 180)})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }

        ctx.beginPath()
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2)
        ctx.fillStyle = node.r > 1 ? 'rgba(255,91,54,.65)' : 'rgba(242,239,231,.28)'
        ctx.fill()
      }

      if (mouse.active) {
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, 24, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(255,91,54,.32)'
        ctx.lineWidth = 1
        ctx.stroke()
      }

      if (enabled) raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled])

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
}
