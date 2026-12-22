import { FaStar } from 'react-icons/fa'
import { reviewsData } from '../../data/reviews'
import { useFilmStrip } from '../FilmStrip/useFilmStrip'
import './FilmReviews.css'

const count = reviewsData.length
const palettes = [
  ['#482644', '#b94829', '#ff8c48'], ['#60431e', '#392130', '#ffc62b'],
  ['#312755', '#532342', '#b487ff'], ['#174142', '#201b32', '#37cbb7'],
  ['#583349', '#fb9d45', '#f86989'], ['#283957', '#793e24', '#69b5fe'],
  ['#443249', '#342334', '#f67fb6'], ['#344326', '#a14a26', '#b5da54'],
]

function Avatar({ index }) {
  const [bg, hair, shirt] = palettes[index]
  return (
    <svg className="film-avatar" viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
      <rect width="24" height="24" fill={bg} />
      <path fill={hair} d={index % 2 ? 'M5 7h2V5h3V3h7v2h2v10H5z' : 'M4 8h1V6h2V4h10v2h2v2h1v12H4z'} />
      <path fill={shirt} d="M4 24v-3h2v-2h3v-1h6v1h3v2h2v3z" />
      <path fill="#e48b56" d="M10 16h4v4h-4zM5 11h14v3H5z" />
      <path fill="#ffca89" d="M7 8h10v8h-2v2H9v-2H7z" />
      <path fill={hair} d={index % 3 ? 'M6 7h12v3h-3V9h-3V8h-2v2H6z' : 'M6 7h12v4h-2V9h-2V8h-2v1h-2v1H8v2H6z'} />
      <g fill="#28182c" className="film-avatar__eyes"><path d="M9 11h1v3H9zm5 0h1v3h-1z" /></g>
      <path fill="#ad5335" d="M11 15h3v1h-3z" />
      <path fill="#fff" opacity=".45" d="M7 6h4v1H7zM6 21h2v1H6z" />
    </svg>
  )
}

function Frame({ review, index, selected, duplicate }) {
  return (
    <article className={`film-frame${selected ? ' is-selected' : ''}`} aria-hidden={duplicate}>
      <div className="film-frame__head">
        <Avatar index={index} />
        <div><h3>{review.name}</h3><span>{review.date}</span></div>
        <div className="film-frame__stars" role="img" aria-label={`${review.rating} из 5`}>
          {Array.from({ length: review.rating }, (_, i) => <FaStar key={i} aria-hidden="true" />)}
        </div>
      </div>
      <blockquote>{review.text}</blockquote>
      <div className="film-frame__foot" aria-hidden="true">
        <svg viewBox="0 0 14 9" fill="currentColor"><path d="M0 0h6v6H4v2H1V6h2V5H0zM8 0h6v6h-2v2H9V6h2V5H8z" /></svg>
      </div>
    </article>
  )
}

export default function FilmReviews() {
  const { active, track } = useFilmStrip(count)
  return (
    <section id="reviews" className="reviews reviews--polished film" aria-labelledby="film-title">
      <div className="container film__header">
        <h2 id="film-title">Отзывы гостей</h2>
      </div>
      <div className="film__viewport" tabIndex={0} role="group" aria-label="Лента отзывов">
        <div className="film__track" ref={track}>
          {[-1, 0, 1].map(copy => reviewsData.map((review, index) => (
            <Frame key={`${copy}-${review.id}`} review={review} index={index}
              selected={active === index} duplicate={copy !== 0} />
          )))}
        </div>
      </div>
    </section>
  )
}
