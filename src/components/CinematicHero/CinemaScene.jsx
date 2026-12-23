import { useEffect, useRef } from 'react'
import './CinemaScene.css'

// Back to front. Positions and widths are percentages of the scene.
const pieces = [
  // sprite, x, y, width, rotation, parallax depth, launch delay (ms)
  ['slate', 29, 51, 32, -5, -1, 100],
  ['corn', 22, 19, 4, 110, -.6, 360],
  ['corn', 70, 9, 5, 65, -.7, 430],
  ['cube', 31, 17, 5, -12, .7, 340],
  ['tub', 46, 50, 42, -3, .4, 0],
  ['mic', 77, 28, 19, 7, 1.3, 190],
  ['corn', 37, 7, 6, -50, 1, 320],
  ['corn', 48, 6, 3.6, 140, .8, 420],
  ['cube', 60, 9, 9, -14, 1.5, 270],
  ['corn', 65, 32, 4, 45, 1.2, 410],
  ['corn', 18, 78, 3, -95, 1, 370],
  ['corn', 25, 65, 8, -24, 2.1, 300],
  ['cube', 33, 82, 5, 25, 1.6, 450],
  ['corn', 39, 89, 6, 112, 1, 330],
  ['pad', 63, 70, 42, -2, 1.9, 230],
  ['cube', 83, 47, 3.8, 22, 1.1, 360],
  ['corn', 85, 58, 5, -112, 2, 480],
]

export default function CinemaScene() {
  const scene = useRef(null)

  useEffect(() => {
    const art = scene.current
    const hero = art.closest('section')
    const interactive = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let frame
    function aim(x, y) {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        art.style.setProperty('--aim-x', x)
        art.style.setProperty('--aim-y', y)
      })
    }
    function move(event) {
      if (!interactive.matches || event.pointerType === 'touch') return
      const box = hero.getBoundingClientRect()
      aim(2 * (event.clientX - box.left) / box.width - 1, 2 * (event.clientY - box.top) / box.height - 1)
    }
    function reset() { aim(0, 0) }
    const observer = new IntersectionObserver(([entry]) => {
      art.classList.toggle('is-paused', !entry.isIntersecting)
      if (!entry.isIntersecting) reset()
    })
    observer.observe(hero)
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', reset)
    interactive.addEventListener('change', reset)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)
      interactive.removeEventListener('change', reset)
    }
  }, [])

  return (
    <div className="hero-cinematic__art" ref={scene} aria-hidden="true">
      <div className="cinema-light" />
      <div className="cinema-dust" />
      {pieces.map(([name, x, y, width, angle, depth, delay], i) => (
        <div key={i} className={'cinema-piece cinema-piece--' + name} style={{
          left: x + '%', top: y + '%', width: width + '%',
          '--angle': angle + 'deg', '--depth': depth, '--delay': delay + 'ms',
          '--origin-x': (46 - x) * .68 + 'cqw', '--origin-y': (41 - y) * .45 + 'cqw',
          '--period': (3.3 + (i % 5) * .62) + 's', '--phase': -i * 1.37 + 's',
        }}>
          <div className="cinema-launch">
            <img src={'/images/hero/' + name + '.webp'} alt="" draggable="false"
              fetchpriority={width > 35 ? 'high' : 'auto'} />
          </div>
        </div>
      ))}
    </div>
  )
}
