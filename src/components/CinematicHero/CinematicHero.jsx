import './CinematicHero.css'

const CinematicHero = () => {
  const handleBookingClick = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero-cinematic" aria-labelledby="cinematic-hero-title">
      <div className="hero-cinematic__image" aria-hidden="true" />
      <div className="hero-cinematic__shade" aria-hidden="true" />

      <div className="hero-cinematic__content container">
        <div className="hero-cinematic__copy">
          <p className="hero-cinematic__eyebrow">Антикинотеатр в Ярославле</p>
          <h1 className="hero-cinematic__title" id="cinematic-hero-title">PIXEL</h1>
          <p className="hero-cinematic__lead">
            Кино, игры и караоке —<br />только ваша компания
          </p>
          <button className="hero-cinematic__cta" type="button" onClick={handleBookingClick}>
            Выбрать зал
          </button>

          <div className="hero-cinematic__stats" aria-label="Основные преимущества">
            <div className="hero-cinematic__stat"><strong>от 700 ₽</strong><span>за час</span></div>
            <div className="hero-cinematic__stat"><strong>3</strong><span>зала</span></div>
            <div className="hero-cinematic__stat">
              <strong>4.9 <span className="hero-cinematic__star">★</span></strong>
              <span>рейтинг</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-cinematic__scroll" aria-hidden="true"><span />Листайте вниз</div>
    </section>
  )
}

export default CinematicHero
