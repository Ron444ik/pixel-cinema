import { FiArrowRight } from 'react-icons/fi'
import { hallsData } from '../../data/halls'
import './CinematicHero.css'

const hall = hallsData.find(room => room.id === 3)

const CinematicHero = ({ onBook }) => {
  return (
    <section
      id="cinematic-hero"
      className="hero-cinematic"
      aria-labelledby="cinematic-hero-title"
    >
      <div
        className="hero-cinematic__frame"
        style={{ '--photo': `url("${hall.image}")` }}
        aria-hidden="true"
      >
        <img src={hall.image} alt="" fetchpriority="high" />
      </div>
      <div className="hero-cinematic__shade" aria-hidden="true" />

      <div className="hero-cinematic__content container">
        <div className="hero-cinematic__copy">
          <p className="hero-cinematic__eyebrow">Антикинотеатр в Ярославле</p>
          <h1 className="hero-cinematic__title" id="cinematic-hero-title">PIXEL</h1>
          <p className="hero-cinematic__lead">Кино, игры и караоке —<br />только ваша компания</p>
          <button className="hero-cinematic__cta pixel-cta" type="button" onClick={() => onBook(hall)}>
            Выбрать зал <FiArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default CinematicHero
