import { useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { hallsData } from '../../data/halls'
import './CinematicHero.css'

const initialIndex = hallsData.findIndex(hall => hall.id === 3)
const formatNumber = number => String(number).padStart(2, '0')

const CinematicHero = ({ onBook }) => {
  const [index, setIndex] = useState(initialIndex)
  const touchStart = useRef(null)
  const hall = hallsData[index]

  const step = direction => {
    setIndex(current => (current + direction + hallsData.length) % hallsData.length)
  }

  const startSwipe = event => {
    touchStart.current = event.touches.length === 1 && !event.target.closest('button')
      ? event.touches[0] : null
  }

  const finishSwipe = event => {
    const start = touchStart.current
    touchStart.current = null
    if (!start) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    const dy = end.clientY - start.clientY
    if (Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.5)) step(dx < 0 ? 1 : -1)
  }

  return (
    <section
      id="cinematic-hero"
      className="hero-cinematic"
      aria-labelledby="cinematic-hero-title"
      onTouchStart={startSwipe}
      onTouchEnd={finishSwipe}
      onTouchCancel={() => { touchStart.current = null }}
    >
      {hallsData.map((room, i) => (
        <div
          key={room.id}
          className={`hero-cinematic__frame${i === index ? ' is-active' : ''}`}
          style={{ '--photo': `url("${room.image}")` }}
          aria-hidden="true"
        >
          <img src={room.image} alt="" fetchpriority={i === initialIndex ? 'high' : 'low'} />
        </div>
      ))}
      <div className="hero-cinematic__shade" aria-hidden="true" />

      <div className="hero-cinematic__content container">
        <div
          className="hero-cinematic__switch"
          role="group"
          aria-label="Фотографии залов"
          onKeyDown={event => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault()
              step(event.key === 'ArrowLeft' ? -1 : 1)
            }
          }}
        >
          <span aria-live="polite" aria-atomic="true">
            <small>{formatNumber(index + 1)} / {formatNumber(hallsData.length)}</small>
            <b key={hall.id}>{hall.name}</b>
          </span>
          <button type="button" aria-label="Предыдущий зал" onClick={() => step(-1)}>
            <FiArrowLeft aria-hidden="true" />
          </button>
          <button type="button" aria-label="Следующий зал" onClick={() => step(1)}>
            <FiArrowRight aria-hidden="true" />
          </button>
        </div>

        <div className="hero-cinematic__copy">
          <p className="hero-cinematic__eyebrow">Антикинотеатр в Ярославле</p>
          <h1 className="hero-cinematic__title" id="cinematic-hero-title">PIXEL</h1>
          <p className="hero-cinematic__lead">Кино, игры и караоке —<br />только ваша компания</p>
          <button className="hero-cinematic__cta" type="button" onClick={() => onBook(hall)}>
            Выбрать зал <FiArrowRight aria-hidden="true" />
          </button>
        </div>

        <div className="hero-cinematic__stats" aria-label="Основные преимущества">
          <div className="hero-cinematic__stat"><strong>от 700 ₽</strong><span>за час</span></div>
          <div className="hero-cinematic__stat"><strong>{hallsData.length}</strong><span>зала</span></div>
          <div className="hero-cinematic__stat">
            <strong>4.9 <span className="hero-cinematic__star">★</span></strong>
            <span>рейтинг</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CinematicHero
