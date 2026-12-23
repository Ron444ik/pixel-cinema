import { useEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiMaximize, FiX, FiZoomIn } from 'react-icons/fi'
import { FaUsers, FaVolumeUp } from 'react-icons/fa'
import { hallsData } from '../../data/halls'
import { ActivityIcon } from '../ActivityIcon'
import './Halls.css'

const featureIcons = {
  PS4: 'games',
  PS5: 'games',
  Настолки: 'dice',
  'Своя еда': 'pizza',
  Микрофон: 'karaoke',
  Караоке: 'karaoke',
}

function HallPhoto({ hall, onClose }) {
  const dialog = useRef(null)
  const [zoomed, setZoomed] = useState(false)

  const closeOnBackdrop = event => {
    if (event.target === event.currentTarget) dialog.current.close()
  }

  const toggleZoom = event => {
    const image = event.currentTarget
    const viewport = image.parentElement
    const bounds = image.getBoundingClientRect()
    const x = event.detail ? (event.clientX - bounds.left) / bounds.width : .5
    const y = event.detail ? (event.clientY - bounds.top) / bounds.height : .5
    setZoomed(!zoomed)
    if (!zoomed) {
      requestAnimationFrame(() => {
        viewport.scrollLeft = x * image.offsetWidth - viewport.clientWidth / 2
        viewport.scrollTop = y * image.offsetHeight - viewport.clientHeight / 2
      })
    }
  }

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      className="hall-photo"
      aria-labelledby="hall-photo-title"
      onClose={onClose}
      onClick={closeOnBackdrop}
    >
      <div className="hall-photo__viewport" onClick={closeOnBackdrop}>
        <button
          type="button"
          className="hall-photo__image"
          aria-label={zoomed ? 'Уменьшить фото' : 'Увеличить фото'}
          aria-pressed={zoomed}
          onClick={toggleZoom}
        >
          <img src={hall.image} alt={hall.name} draggable="false" />
          <FiZoomIn aria-hidden="true" />
        </button>
      </div>
      <h3 id="hall-photo-title">{hall.name}</h3>
      <button type="button" className="hall-photo__close" aria-label="Закрыть фото" onClick={() => dialog.current.close()}>
        <FiX aria-hidden="true" />
      </button>
    </dialog>
  )
}

// Measure the stationary wrapper so the card's own rotation never shifts the pointer origin.
function lightTicket(event) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const wrapper = event.currentTarget
  const rect = wrapper.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  wrapper.style.setProperty('--light-x', `${x * 100}%`)
  wrapper.style.setProperty('--light-y', `${y * 100}%`)
  wrapper.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`)
  wrapper.style.setProperty('--tilt-y', `${(x - 0.5) * 7}deg`)
}

function HallTicket({ hall, onBook, onPreview }) {
  return (
    <article className="hall-ticket" onPointerMove={lightTicket} aria-labelledby={`hall-title-${hall.id}`}>
      <div className="hall-card">
        <div className="hall-card__body">
          <div className="hall-card__cover">
            <button
              className="hall-card__zoom"
              type="button"
              aria-label={`Открыть фото — ${hall.name}`}
              aria-haspopup="dialog"
              onClick={() => onPreview(hall)}
            >
              <img src={hall.image} alt="" loading="lazy" />
              <span><FiMaximize aria-hidden="true" /></span>
            </button>
            <span className="hall-card__brand" aria-hidden="true">PIXEL</span>
            <h3 id={`hall-title-${hall.id}`}>{hall.name}</h3>
          </div>

          <div className="hall-card__info">
            <dl>
              <div><dt><FaUsers aria-hidden="true" />Вместимость</dt><dd>{hall.capacity}</dd></div>
              <div><dt><ActivityIcon name="screen" />Экран</dt><dd>{hall.screen}</dd></div>
              <div><dt><FaVolumeUp aria-hidden="true" />Звук</dt><dd>{hall.sound}</dd></div>
            </dl>
            <ul className="hall-card__features">
              {hall.features.map(feature => (
                <li key={feature}>
                  <ActivityIcon name={featureIcons[feature]} />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hall-card__stub">
          <span className="hall-card__price">{hall.startingRate && 'от '}{hall.hourlyRate.toLocaleString('ru-RU')} ₽ <small>/ час</small></span>
          <button
            type="button"
            className="hall-card__btn"
            aria-label={`Забронировать — ${hall.name}`}
            onClick={() => onBook(hall)}
          >
            Забронировать <FiArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

function Halls({ onBook }) {
  const track = useRef(null)
  const [preview, setPreview] = useState(null)
  const [current, setCurrent] = useState(0)

  const showHall = direction => {
    const index = (current + direction + hallsData.length) % hallsData.length
    const row = track.current
    row.scrollTo({ left: row.children[index].offsetLeft - row.firstElementChild.offsetLeft })
  }

  const updateCurrent = () => {
    const row = track.current
    const stride = row.children[1].offsetLeft - row.firstElementChild.offsetLeft
    const index = Math.round(row.scrollLeft / stride)
    setCurrent(Math.max(0, Math.min(index, hallsData.length - 1)))
  }

  return (
    <section className="halls" id="halls" aria-labelledby="halls-title">
      <div className="container">
        <div className="halls__heading">
          <h2 id="halls-title">Наши залы</h2>
          <div className="halls__controls">
            <button type="button" aria-label="Предыдущий зал" onClick={() => showHall(-1)}>
              <FiArrowLeft />
            </button>
            <button type="button" aria-label="Следующий зал" onClick={() => showHall(1)}>
              <FiArrowRight />
            </button>
          </div>
        </div>

        <div className="halls__grid" ref={track} onScroll={updateCurrent}>
          {hallsData.map(hall => (
            <HallTicket key={hall.id} hall={hall} onBook={onBook} onPreview={setPreview} />
          ))}
        </div>
        <div className="halls__dots" aria-live="polite">
          {hallsData.map((hall, index) => (
            <span key={hall.id} className={index === current ? 'is-current' : ''}>
              {index === current && hall.name}
            </span>
          ))}
        </div>
      </div>
      {preview && <HallPhoto hall={preview} onClose={() => setPreview(null)} />}
    </section>
  )
}

export default Halls
