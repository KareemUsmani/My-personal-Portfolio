import { useEffect, useRef, useState } from 'react'

export default function Counter({ value = 0, suffix = '', duration = 1800 }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    let frame = 0
    let start = 0
    let cancelled = false
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const run = (timestamp) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) frame = requestAnimationFrame(run)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          if (reduceMotion) {
            setDisplay(value)
          } else {
            frame = requestAnimationFrame(run)
          }
          observer.disconnect()
        })
      },
      { threshold: 0.5 },
    )

    observer.observe(node)

    return () => {
      cancelled = true
      observer.disconnect()
      if (frame) cancelAnimationFrame(frame)
      if (cancelled) return
    }
  }, [value, duration])

  return (
    <span ref={ref} className="counter">
      {display}
      {suffix && <span className="counter__suffix">{suffix}</span>}
    </span>
  )
}
