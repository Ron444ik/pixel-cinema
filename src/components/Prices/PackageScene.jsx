import { useEffect, useRef } from 'react'
import { createBrush } from './pixelBrush'
import * as scenes from './pixelScenes'

export default function PackageScene({ scene }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas.getContext('2d', { alpha: false })
    if (!context) return
    const brush = createBrush(context)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const draw = scenes[scene]
    let visible = false
    let frame = 0
    let elapsed = 0
    let last = 0

    function paint(time) {
      brush.resetSeed()
      draw(brush, time)
    }

    function animate(now) {
      if (!last || now - last >= 1000 / 24) {
        if (last) elapsed += (now - last) / 1000
        last = now
        paint(elapsed)
      }
      frame = requestAnimationFrame(animate)
    }

    function sync() {
      cancelAnimationFrame(frame)
      last = 0
      if (motion.matches) paint(0)
      else if (visible && !document.hidden) frame = requestAnimationFrame(animate)
    }

    paint(0)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    motion.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', sync)
      motion.removeEventListener('change', sync)
    }
  }, [scene])

  return <canvas ref={ref} width="240" height="120" aria-hidden="true" />
}
