import { useEffect, useState } from 'react'

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reduceMotion ? 250 : 1700
    let frame = 0
    let exitTimer = 0
    let start = 0

    const tick = (timestamp) => {
      if (!start) start = timestamp
      const elapsed = timestamp - start
      const next = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - next, 2.2)
      setProgress(Math.round(eased * 100))

      if (next < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        exitTimer = window.setTimeout(() => setLeaving(true), 180)
        exitTimer = window.setTimeout(() => onComplete?.(), 900)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(exitTimer)
    }
  }, [onComplete])

  return (
    <div className={`loader${leaving ? ' loader--leaving' : ''}`} role="status" aria-live="polite">
      <div className="loader__grain" />
      <div className="loader__top">
        <span className="loader__label">PORTFOLIO / 2026</span>
        <span className="loader__label loader__label--red">FULL STACK DEVELOPER</span>
      </div>

      <div className="loader__center">
        <span
          className="loader__wordmark"
          data-text="KAREEM"
          style={{ '--load': progress }}
          aria-hidden="true"
        >
          KAREEM
        </span>
      </div>

      <div className="loader__bottom">
        <div className="loader__bar">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <div className="loader__meta">
          <span>Loading experience</span>
          <span className="loader__percent">{String(progress).padStart(3, '0')}%</span>
        </div>
      </div>
    </div>
  )
}
