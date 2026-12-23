import { FiArrowRight, FiMapPin } from 'react-icons/fi'
import { scrollToSection } from '../../utils/scrollToSection'
import './CinematicHero.css'

const CinematicHero = () => (
  <section id="cinematic-hero" className="hero-cinematic" aria-labelledby="cinematic-hero-title">
    <div className="hero-cinematic__content container">
      <img
        className="hero-cinematic__art"
        src="/images/pixel-1536.webp"
        srcSet="/images/pixel-840.webp 840w, /images/pixel-1536.webp 1536w"
        sizes="(max-width: 760px) 110vw, (max-width: 1440px) 64vw, 940px"
        width="1536" height="1024" fetchpriority="high" alt=""
      />
      <div className="hero-cinematic__copy">
        <h1 className="hero-cinematic__title" id="cinematic-hero-title">PIXEL</h1>
        <p className="hero-cinematic__lead">Кино, игры и караоке<br />только для своих</p>
        <p className="hero-cinematic__location">
          <FiMapPin aria-hidden="true" /> Антикинотеатр в Ярославле
        </p>
        <button className="hero-cinematic__cta pixel-cta" type="button" onClick={() => scrollToSection('halls')}>
          Выбрать зал <FiArrowRight aria-hidden="true" />
        </button>
      </div>
    </div>
  </section>
)

export default CinematicHero
