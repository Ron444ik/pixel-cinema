import { useCallback, useEffect, useRef, useState } from 'react'
import { useFilmStrip } from '../FilmStrip/useFilmStrip'
import { FiX } from 'react-icons/fi'
import { horizontalWheel } from '../../utils/horizontalWheel'
import './Gallery.css'

const originals = [
  { src: '/images/5.jpg', alt: 'Групповое фото гостей в большом зале' },
  { src: '/images/6.jpg', alt: 'Друзья с золотыми шарами на двадцатилетии', position: '50% 10%' },
  { src: '/images/7.jpg', alt: 'Компания перед киноэкраном' },
  { src: '/images/8.jpg', alt: 'Танцы в зале с воздушными шарами' },
  { src: '/images/9.jpg', alt: 'Гости в креслах на фоне гирлянд', position: '50% 42%' },
  { src: '/images/10.jpg', alt: 'Подруги на диване под гирляндой из звёзд' },
  { src: '/images/11.jpg', alt: 'Вечеринка с друзьями в PIXEL' },
]

const photos = [6, 5, 3, 4, 1, 2, 0].map(index => originals[index])
const count = photos.length
const wrap = index => (index + count) % count

function ClassicGallery() {
  return (
    <section className="gallery">
      <div className="gallery__title-wrapper"><h2 className="section-title">АТМОСФЕРА PIXEL</h2></div>
      <div className="gallery__marquee">
        {[0, 1].map(copy => (
          <div key={copy} className="gallery__track gallery__track--reverse" aria-hidden={copy === 1}>
            {[...originals, ...originals].map((photo, i) => (
              <div key={i} className="gallery__item">
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

function PhotoStrip() {
  const viewer = useRef(null)
  const drag = useRef(null)
  const swiped = useRef(false)
  const [current, select] = useState(0)
  const [open, setOpen] = useState(false)
  const { track, active } = useFilmStrip(count, { direction: 'right', paused: open })
  const photo = photos[current]
  const step = useCallback(delta => select(index => wrap(index + delta)), [])

  useEffect(() => horizontalWheel(viewer.current, step), [step])

  useEffect(() => {
    if (window.location.hash !== '#gallery') return
    const frame = requestAnimationFrame(() => {
      document.getElementById('gallery')?.scrollIntoView({ behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  function onKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    step(event.key === 'ArrowLeft' ? -1 : 1)
  }

  const gestures = {
    onPointerDown(event) {
      if (!event.isPrimary || event.button !== 0) return
      swiped.current = false
      drag.current = { id: event.pointerId, x: event.clientX }
      event.target.setPointerCapture(event.pointerId)
    },
    onPointerCancel() {
      drag.current = null
    },
    onPointerUp(event) {
      if (drag.current?.id !== event.pointerId) return
      const distance = event.clientX - drag.current.x
      drag.current = null
      if (Math.abs(distance) < 34) return
      swiped.current = true
      step(distance < 0 ? 1 : -1)
    },
    onClickCapture(event) {
      if (event.detail && swiped.current) event.stopPropagation()
      swiped.current = false
    },
  }

  return (
    <section className="gallery showcase film" id="gallery" aria-labelledby="gallery-title">
      <div className="container film__header">
        <h2 id="gallery-title">Атмосфера <span>PIXEL</span></h2>
      </div>
      <div className="film__viewport">
        <div className="film__track" ref={track}>
          {[-1, 0, 1].map(copy => photos.map(({ src, alt, position }, index) => (
            <button key={`${copy}-${src}`} className="showcase__photo" type="button"
              tabIndex={copy === 0 && index === active ? 0 : -1}
              aria-hidden={copy !== 0} aria-haspopup="dialog"
              aria-label={`Открыть фото. ${alt}`}
              onClick={() => {
                select(index)
                setOpen(true)
                viewer.current.showModal()
              }}>
              <img src={src} alt="" draggable="false" loading="lazy" style={{ objectPosition: position }} />
            </button>
          )))}
        </div>
      </div>
      <dialog ref={viewer} onKeyDown={onKeyDown} className="showcase__viewer" aria-label="Просмотр фотографий"
        onClose={() => setOpen(false)}>
        <button className="showcase__close" aria-label="Закрыть фото" onClick={() => viewer.current.close()}><FiX /></button>
        <div className="showcase__full" {...gestures} onClick={() => viewer.current.close()}>
          {open && <img src={photo.src} alt={photo.alt} draggable="false" />}
        </div>
      </dialog>
    </section>
  )
}

export default function Gallery({ variant }) {
  return variant === 'polished' ? <PhotoStrip /> : <ClassicGallery />
}
