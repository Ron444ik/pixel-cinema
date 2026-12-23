import { FaMapMarkerAlt } from 'react-icons/fa'
import { FiArrowRight } from 'react-icons/fi'
import { scrollToSection } from '../../utils/scrollToSection'
import CinemaScene from './CinemaScene'
import './CinematicHero.css'

const CinematicHero = () => (
  <section id="cinematic-hero" className="hero-cinematic" aria-labelledby="cinematic-hero-title">
    <div className="hero-cinematic__content container">
      <CinemaScene />
      <div className="hero-cinematic__copy">
        <p className="hero-cinematic__location">
          <FaMapMarkerAlt aria-hidden="true" /> Антикинотеатр в Ярославле
        </p>
        <h1 className="hero-cinematic__title" id="cinematic-hero-title">PIXEL</h1>
        <p className="hero-cinematic__lead">Кино, игры и караоке<br />только для своих</p>
        <button className="hero-cinematic__cta pixel-cta" type="button" onClick={() => scrollToSection('halls')}>
          Выбрать зал <FiArrowRight aria-hidden="true" />
        </button>
      </div>
    </div>
  </section>
)

export default CinematicHero
