import { useState } from 'react'
import './About.css'

const activities = [
  { id: 'cinema', image: '/images/hero/slate.webp', title: 'Кино', text: 'Смотрите фильмы на большом экране с объёмным звуком.' },
  { id: 'games', image: '/images/hero/pad.webp', title: 'Игры', text: 'Играйте с друзьями на PS4 и PS5 в отдельном зале.' },
  { id: 'karaoke', image: '/images/hero/mic.webp', title: 'Караоке', text: 'Выберите любимую песню и спойте её вместе с друзьями.' },
  { id: 'dice', image: '/images/about/dice.webp', title: 'Настолки', text: 'Выбирайте настольные игры для двоих или целой компании.' },
  { id: 'pizza', image: '/images/about/pizza.webp', title: 'Своя еда', text: 'Берите с собой любимые закуски и напитки.' },
  { id: 'party', image: '/images/about/party.webp', title: 'Праздники', text: 'Отметьте день рождения или соберите коллег на корпоратив.' },
]

function About() {
  const [active, setActive] = useState(activities[1])

  const handleKeyDown = (event, index) => {
    const offsets = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }
    const offset = offsets[event.key]
    if (!offset) return
    event.preventDefault()
    const next = (index + offset + activities.length) % activities.length
    setActive(activities[next])
    event.currentTarget.parentElement.children[next].focus({ preventScroll: true })
  }

  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="container about__layout">
        <header className="about__intro">
          <h2 id="about-title">О нас</h2>
          <p className="about__description">
            Соберитесь вдвоём или компанией до 15 человек. В&nbsp;PIXEL вы платите только за время.
          </p>
        </header>

        <div className="about__choices" role="group" aria-label="Занятия в PIXEL">
          {activities.map((activity, index) => (
            <button
              key={activity.id}
              data-activity={activity.id}
              type="button"
              aria-pressed={activity === active}
              aria-controls="activity-preview"
              onPointerMove={event => {
                if (event.pointerType === 'mouse' && activity !== active) setActive(activity)
              }}
              onClick={() => setActive(activity)}
              onKeyDown={event => handleKeyDown(event, index)}
            >
              <img src={activity.image} alt="" draggable="false" fetchpriority="low" />
              {activity.title}
            </button>
          ))}
        </div>

        <div className="about__preview" id="activity-preview">
          <div className="about__stage" aria-hidden="true">
            {activities.map(activity => (
              <div
                key={activity.id}
                className={`about__item about__item--${activity.id}`}
                data-active={activity === active}
              >
                <img src={activity.image} alt="" draggable="false" fetchpriority="low" />
              </div>
            ))}
          </div>
          <div className="about__caption" aria-live="polite" aria-atomic="true">
            <h3>{active.title}</h3>
            <p>{active.text}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
