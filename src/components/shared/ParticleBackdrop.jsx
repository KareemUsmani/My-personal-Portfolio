import { useEffect, useRef } from 'react'

const rand = (min, max) => Math.random() * (max - min) + min

const VARIANTS = {
  light: {
    inkRgb: '11, 11, 11',
    redRgb: '225, 6, 0',
    inkBase: 0.12,
    inkPulse: 0.09,
    redBase: 0.28,
    redPulse: 0.18,
    linkAlpha: 0.13,
    hoverLineAlpha: 0.42,
    glowColor: 'rgba(225, 6, 0, 0.11)',
    ringColor: 'rgba(225, 6, 0, 0.5)',
  },
  dark: {
    inkRgb: '255, 255, 255',
    redRgb: '255, 70, 60',
    inkBase: 0.2,
    inkPulse: 0.12,
    redBase: 0.4,
    redPulse: 0.2,
    linkAlpha: 0.1,
    hoverLineAlpha: 0.55,
    glowColor: 'rgba(225, 6, 0, 0.24)',
    ringColor: 'rgba(255, 90, 80, 0.7)',
  },
}

export default function ParticleBackdrop({
  variant = 'light',
  className = '',
  density = 1,
  speed = 1,
  areaDivisor = 19000,
  minCount = 26,
  maxCount = 84,
  linkRange = 152,
  hoverRange = 180,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const host = canvas.parentElement
    const theme = VARIANTS[variant] ?? VARIANTS.light
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let dpr = 1
    let particles = []
    let raf = 0
    let running = false
    let visible = true
    let resizeObserver
    let intersectionObserver
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false }

    const setup = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const rawCount = Math.round(((width * height) / areaDivisor) * density)
      const count = Math.max(minCount, Math.min(maxCount, rawCount))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: rand(-0.22, 0.22) * speed,
        vy: rand(-0.17, 0.17) * speed,
        r: rand(1, 2.4),
        red: Math.random() < 0.26,
        phase: Math.random() * Math.PI * 2,
        drift: rand(0.0009, 0.0024),
      }))
    }

    const handlePointerMove = (event) => {
      if (!visible) return
      const rect = canvas.getBoundingClientRect()
      pointer.tx = event.clientX - rect.left
      pointer.ty = event.clientY - rect.top
      if (!pointer.active) {
        pointer.x = pointer.tx
        pointer.y = pointer.ty
      }
      pointer.active = true
    }

    const handlePointerLeave = () => {
      pointer.active = false
    }

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height)

      if (!reduceMotion) {
        if (pointer.active) {
          pointer.x += (pointer.tx - pointer.x) * 0.14
          pointer.y += (pointer.ty - pointer.y) * 0.14
        }

        for (const p of particles) {
          p.x += p.vx
          p.y += p.vy

          if (pointer.active) {
            const dx = p.x - pointer.x
            const dy = p.y - pointer.y
            const distSq = dx * dx + dy * dy
            if (distSq > 0.01 && distSq < hoverRange * hoverRange) {
              const dist = Math.sqrt(distSq)
              const push = (1 - dist / hoverRange) * 1.15
              p.x += (dx / dist) * push
              p.y += (dy / dist) * push
            }
          }

          if (p.x < -14) p.x = width + 14
          else if (p.x > width + 14) p.x = -14
          if (p.y < -14) p.y = height + 14
          else if (p.y > height + 14) p.y = -14
        }
      }

      /* soft cursor glow */
      if (pointer.active && !reduceMotion) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          210,
        )
        glow.addColorStop(0, theme.glowColor)
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(pointer.x, pointer.y, 210, 0, Math.PI * 2)
        ctx.fill()
      }

      /* particle-to-particle links */
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distSq = dx * dx + dy * dy
          if (distSq < linkRange * linkRange) {
            const alpha = (1 - Math.sqrt(distSq) / linkRange) * theme.linkAlpha
            ctx.strokeStyle = `rgba(${theme.inkRgb}, ${alpha.toFixed(3)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      /* cursor-to-particle links */
      if (pointer.active && !reduceMotion) {
        for (const p of particles) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const distSq = dx * dx + dy * dy
          if (distSq < hoverRange * hoverRange) {
            const alpha = (1 - Math.sqrt(distSq) / hoverRange) * theme.hoverLineAlpha
            ctx.strokeStyle = `rgba(${theme.redRgb}, ${alpha.toFixed(3)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(pointer.x, pointer.y)
            ctx.lineTo(p.x, p.y)
            ctx.stroke()
          }
        }

        ctx.strokeStyle = theme.ringColor
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.arc(pointer.x, pointer.y, 9, 0, Math.PI * 2)
        ctx.stroke()
      }

      /* particles */
      for (const p of particles) {
        const pulse = reduceMotion ? 0.7 : 0.65 + 0.35 * Math.sin(time * p.drift + p.phase)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * (0.85 + pulse * 0.3), 0, Math.PI * 2)
        ctx.fillStyle = p.red
          ? `rgba(${theme.redRgb}, ${(theme.redBase + theme.redPulse * pulse).toFixed(3)})`
          : `rgba(${theme.inkRgb}, ${(theme.inkBase + theme.inkPulse * pulse).toFixed(3)})`
        ctx.fill()
      }
    }

    const loop = (time = 0) => {
      if (!running) return
      draw(time)
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      if (reduceMotion || running) return
      running = true
      raf = requestAnimationFrame(loop)
    }

    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    setup()
    if (reduceMotion) {
      draw(0)
    } else {
      host?.addEventListener('pointermove', handlePointerMove)
      host?.addEventListener('pointerleave', handlePointerLeave)
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true
          if (visible) start()
          else stop()
        },
        { rootMargin: '140px' },
      )
      intersectionObserver.observe(canvas)
      start()
    }

    resizeObserver = new ResizeObserver(() => {
      setup()
      if (reduceMotion || !running) draw(reduceMotion ? 0 : performance.now())
    })
    resizeObserver.observe(canvas)

    return () => {
      stop()
      resizeObserver?.disconnect()
      intersectionObserver?.disconnect()
      host?.removeEventListener('pointermove', handlePointerMove)
      host?.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [variant, density, speed, areaDivisor, minCount, maxCount, linkRange, hoverRange])

  return (
    <canvas
      ref={canvasRef}
      className={`particle-backdrop particle-backdrop--${variant}${
        className ? ` ${className}` : ''
      }`}
      aria-hidden="true"
    />
  )
}
