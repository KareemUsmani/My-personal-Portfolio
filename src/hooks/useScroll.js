import { useEffect, useState } from 'react'

export default function useScroll() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        setScrollY(window.scrollY)
        frame = 0
      })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })

    return () => {
      window.removeEventListener('scroll', update)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return scrollY
}
