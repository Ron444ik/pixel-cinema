import { useEffect, useRef, useState } from 'react'
import { horizontalWheel } from '../../utils/horizontalWheel'
import './FilmStrip.css'

const wrap = (value, count) => ((value % count) + count) % count

export function useFilmStrip(count, { direction = 'left', paused = false } = {}) {
  const track = useRef(null)
  const frozen = useRef(paused)
  const [active, setActive] = useState(1)

  useEffect(() => { frozen.current = paused }, [paused])

  useEffect(() => {
    const reel = track.current
    const viewport = reel.parentElement
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    // Both strips use the same frame width and travel time.
    const velocity = (direction === 'right' ? -1 : 1) / 15500
    let position = 1
    let selected = 1
    let target = null
    let step
    let drag
    let moved = false
    let visible = false
    let resumeAt = 0
    let frame, previous

    function draw() {
      const nearest = Math.round(position)
      const index = wrap(nearest, count)
      // Keep the nearest frame in the middle copy, including across the seam.
      const offset = count + index + (position - nearest)
      reel.style.transform = `translate3d(${-offset * step}px,0,0)`
      if (index !== selected) {
        selected = index
        setActive(index)
      }
    }

    function measure() {
      step = reel.children[1].getBoundingClientRect().left - reel.children[0].getBoundingClientRect().left
      draw()
    }

    function tick(now) {
      frame = requestAnimationFrame(tick)
      const elapsed = Math.min(now - previous, 60)
      previous = now
      if (frozen.current) return
      if (target !== null) {
        position += (target - position) * (1 - Math.exp(-elapsed / 105))
        if (Math.abs(target - position) < 0.001) {
          position = target
          target = null
        }
        draw()
      } else if (!motion.matches && !drag && now >= resumeAt) {
        position += elapsed * velocity
        draw()
      }
    }

    function settle(to) {
      resumeAt = performance.now() + 5500
      target = to
      if (motion.matches) {
        position = to
        target = null
        draw()
      }
    }

    const shift = delta => settle((target ?? Math.round(position)) + delta)
    const unbindWheel = horizontalWheel(viewport, shift)
    function keydown(event) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      shift(event.key === 'ArrowLeft' ? -1 : 1)
    }

    function start(e) {
      if (!e.isPrimary || e.button !== 0) return
      const surface = e.target.closest('button') || viewport
      surface.setPointerCapture(e.pointerId)
      moved = false
      target = null
      drag = { id: e.pointerId, x: e.clientX, time: e.timeStamp, speed: 0 }
    }
    function move(e) {
      if (drag?.id !== e.pointerId) return
      if (!moved && Math.abs(drag.x - e.clientX) < 6) return
      moved = true
      const delta = (drag.x - e.clientX) / step
      drag.speed = delta / Math.max(8, e.timeStamp - drag.time)
      drag.x = e.clientX
      drag.time = e.timeStamp
      position += delta
      draw()
    }
    function end(e) {
      if (drag?.id !== e.pointerId) return
      const speed = e.timeStamp - drag.time < 90 ? drag.speed : 0
      if (moved) settle(Math.round(position + Math.max(-0.8, Math.min(0.8, speed * 135))))
      drag = null
    }

    const events = {
      pointerdown: start, pointermove: move, lostpointercapture: end,
      click(event) {
        // Releasing a dragged photo can also dispatch a click on the button.
        if (moved && event.detail) event.stopPropagation()
      },
      keydown,
    }
    for (const [name, handler] of Object.entries(events)) viewport.addEventListener(name, handler)
    const resize = new ResizeObserver(measure)
    resize.observe(reel)
    measure()
    const observer = new IntersectionObserver(([entry]) => {
      if (visible === entry.isIntersecting) return
      visible = entry.isIntersecting
      if (visible) {
        previous = performance.now()
        frame = requestAnimationFrame(tick)
      } else cancelAnimationFrame(frame)
    })
    observer.observe(viewport)
    return () => {
      observer.disconnect()
      resize.disconnect()
      cancelAnimationFrame(frame)
      unbindWheel()
      for (const [name, handler] of Object.entries(events)) viewport.removeEventListener(name, handler)
    }
  }, [count, direction])

  return { active, track }
}
