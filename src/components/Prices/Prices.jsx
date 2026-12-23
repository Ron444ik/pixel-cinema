import { Fragment, useState, useSyncExternalStore } from 'react'
import { FiArrowRight, FiCheck, FiChevronRight } from 'react-icons/fi'
import { FaClock } from 'react-icons/fa'
import { packagesData } from '../../data/prices'
import { hallsData } from '../../data/halls'
import { ActivityIcon } from '../ActivityIcon'
import PackageScene from './PackageScene'
import './Prices.css'

const compact = window.matchMedia('(max-width: 900px)')
function subscribe(listener) {
  compact.addEventListener('change', listener)
  return () => compact.removeEventListener('change', listener)
}

const filters = [
  { value: '', label: 'Все залы' },
  ...hallsData.map((hall) => ({
    value: hall.bookingValue,
    label: hall.name.replace('Зал для', 'Для').replace(' зал', ''),
  })),
]

const rubles = (amount) => amount.toLocaleString('ru-RU') + ' ₽'
const duration = (hours) => hours + (hours === 1 ? ' час' : hours < 5 ? ' часа' : ' часов')

function PackageDetails({ pkg, hall, onBook }) {
  const bookingHall = hall || (pkg.halls.length === 1 ? pkg.halls[0] : '')
  return (
    <article className="prices__panel" id={`package-${pkg.id}`} aria-label={pkg.name}>
      <PackageScene scene={pkg.scene} />
      {pkg.popular && <span className="prices__hit">Хит</span>}
      <div className="prices__details">
        <h3>{pkg.name}</h3>
        <div className="prices__meta">
          <span>
            <FaClock aria-hidden="true" />
            {duration(pkg.hours)}
          </span>
          <span>
            <ActivityIcon name="screen" />
            {pkg.hall}
          </span>
        </div>
        <ul className="prices__perks">
          {pkg.includes.map((item) => (
            <li key={item}>
              <FiCheck aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <div className="prices__pay">
          <strong>
            {rubles(pkg.price)} <del>{rubles(pkg.oldPrice)}</del>
          </strong>
          <button type="button" className="prices__book pixel-cta" onClick={() => onBook(pkg, bookingHall)}>
            Забронировать <FiArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Prices({ onBook }) {
  const mobile = useSyncExternalStore(subscribe, () => compact.matches)
  const [hall, setHall] = useState('')
  const [chosen, setChosen] = useState(packagesData.find((pkg) => pkg.popular))
  const [collapsed, setCollapsed] = useState(false)
  const options = packagesData.filter((pkg) => !hall || pkg.halls.includes(hall))
  const active = options.includes(chosen) ? chosen : options[0]

  function choose(pkg, button) {
    const closing = mobile && pkg === active && !collapsed
    setChosen(pkg)
    setCollapsed(closing)
    if (mobile && !closing) {
      // Closing the preceding panel moves the next row upwards.
      requestAnimationFrame(() => {
        const top = button.getBoundingClientRect().top
        if (top < 86 || button.nextElementSibling?.getBoundingClientRect().bottom > window.innerHeight) {
          button.scrollIntoView({
            block: 'start',
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          })
        }
      })
    }
  }

  const details = <PackageDetails key={active.id} pkg={active} hall={hall} onBook={onBook} />
  return (
    <section className="prices" id="prices" aria-labelledby="prices-title">
      <div className="container prices__layout">
        <div className="prices__menu">
          <h2 id="prices-title">Пакеты услуг</h2>
          <div className="prices__filters" role="group" aria-label="Выбор зала">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                aria-pressed={hall === filter.value}
                onClick={() => {
                  setHall(filter.value)
                  setCollapsed(false)
                }}
              >
                {filter.label}
              </button>
            ))}
          </div>
          {options.map((pkg) => {
            const open = pkg === active && !(mobile && collapsed)
            return (
              <Fragment key={pkg.id}>
                <button
                  type="button"
                  className="prices__choice"
                  aria-expanded={mobile ? open : undefined}
                  aria-pressed={!mobile ? open : undefined}
                  aria-controls={open ? `package-${pkg.id}` : undefined}
                  onClick={(event) => choose(pkg, event.currentTarget)}
                >
                  <ActivityIcon name={pkg.scene} />
                  <span>{pkg.name}</span>
                  <small>{duration(pkg.hours)}</small>
                  <strong>{rubles(pkg.price)}</strong>
                  <FiChevronRight aria-hidden="true" />
                </button>
                {mobile && open && details}
              </Fragment>
            )
          })}
        </div>
        {!mobile && details}
      </div>
    </section>
  )
}
