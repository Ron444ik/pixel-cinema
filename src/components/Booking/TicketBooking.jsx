import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { FiArrowRight, FiClock, FiCheck, FiFilm, FiInfo, FiMinus, FiPlus } from 'react-icons/fi'
import { hallsData } from '../../data/halls'
import { packagesData } from '../../data/prices'
import { PackagePicker, SessionPickers } from './BookingPicker'
import { addDays, quote, startHours, validStart, venueTime } from '../../utils/booking'
import { isValidRussianPhone } from '../../utils/phone'
import { scrollToSection } from '../../utils/scrollToSection'
import BookingTicket from './BookingTicket'
import './TicketBooking.css'
import './BookingPicker.css'

const demo = (
  <>
    <FiInfo />
    Демо-форма. Данные никуда не отправляются.
  </>
)

function Choice({ selected, onClick, children, ...props }) {
  return (
    <button
      type="button"
      className={selected ? 'isOn' : ''}
      aria-pressed={selected}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}

export default function TicketBooking({ request }) {
  const [opened, setOpened] = useState(null)
  const lastPackage = useRef(null)
  const [pkg, setPackage] = useState(null)
  const [hall, setHall] = useState(hallsData[1])
  const [now, setNow] = useState(venueTime)
  const [date, setDate] = useState(() => addDays(now.today, 1))
  const [time, setTime] = useState(19)
  const [hours, setHours] = useState(3)
  const [expanded, setExpanded] = useState(false)
  const [done, setDone] = useState(false)
  const [timeError, setTimeError] = useState(false)
  const section = useRef(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()
  const total = quote(hall, hours, pkg)
  const available = hallsData.filter((h) => !pkg || pkg.halls.includes(h.bookingValue))

  useEffect(() => {
    if (window.location.hash !== '#booking') return
    const frame = requestAnimationFrame(() => section.current?.scrollIntoView({ behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const update = () => setNow(venueTime())
    const timer = setInterval(update, 60000)
    window.addEventListener('focus', update)
    return () => {
      clearInterval(timer)
      window.removeEventListener('focus', update)
    }
  }, [])

  function applyPackage(pack, requestedHall) {
    setPackage(pack)
    if (pack) lastPackage.current = pack
    setHall((previous) => {
      const allowed = hallsData.filter((h) => !pack || pack.halls.includes(h.bookingValue))
      return (
        allowed.find((h) => h.bookingValue === requestedHall) ??
        (allowed.includes(previous) ? previous : allowed[0])
      )
    })
  }

  function switchMode(usePackage) {
    if (usePackage && !pkg) {
      const compatible = packagesData.filter((p) => p.halls.includes(hall.bookingValue))
      const initial = compatible.includes(lastPackage.current)
        ? lastPackage.current
        : (compatible.find((p) => p.popular) ?? compatible[0])
      applyPackage(initial)
      setOpened('package-choice')
    } else {
      if (!usePackage) applyPackage(null)
      setOpened(null)
    }
  }

  useEffect(() => {
    if (!request) return
    applyPackage(request.package ?? null, request.value)
    setOpened(null)
    setDone(false)
    setTimeError(false)
  }, [request])

  function chooseDate(next) {
    setDate(next)
    if (!validStart(next, time, now)) setTime(startHours.find((hour) => validStart(next, hour, now)))
    setTimeError(false)
  }

  function submit() {
    const clock = venueTime()
    setNow(clock)
    if (!validStart(date, time, clock)) {
      setTimeError(true)
      return
    }
    reset()
    setExpanded(false)
    setDone(true)
    if (section.current.getBoundingClientRect().top < 0) scrollToSection('booking')
  }

  return (
    <section
      id="booking"
      ref={section}
      aria-labelledby="booking-title"
      className={`booking-panel${pkg ? ' pkg' : ''}${done ? ' done' : ''}`}
      style={{ '--glow': pkg ? '#362432' : ['#48301a', '#392918', '#423718'][hall.id - 1] }}
    >
      <div className="container">
        <div className="heading">
          <h2 id="booking-title">Забронировать зал</h2>
          <div className="demo">{demo}</div>
        </div>
        <div className="layout">
          {done ? (
            <div className="sheet confirmation" role="status">
              <FiCheck />
              <h3>Заявка заполнена</h3>
              <p>Это демонстрация. Данные не отправлены, зал не забронирован.</p>
              <button className="submit pixel-cta" onClick={() => setDone(false)}>
                Заполнить ещё раз <FiArrowRight />
              </button>
            </div>
          ) : (
            <form className="sheet" onSubmit={handleSubmit(submit)} noValidate data-picker={opened}>
              <div className="booking-mode" role="group" aria-label="Формат посещения">
                <Choice selected={!pkg} onClick={() => switchMode(false)}>
                  <FiClock />
                  Почасовая аренда
                </Choice>
                <Choice selected={!!pkg} onClick={() => switchMode(true)}>
                  <FiFilm />
                  Пакет услуг
                </Choice>
              </div>
              {pkg && <PackagePicker pkg={pkg} choose={applyPackage} opened={opened} setOpened={setOpened} />}
              <div role="group" aria-label="Выберите зал">
                <div className="label">Выберите зал</div>
                <div className="options hallopts">
                  {available.map((item) => (
                    <Choice key={item.id} selected={item === hall} onClick={() => setHall(item)}>
                      {item === hall && <FiCheck />}
                      {item.name.replace('Зал для', 'Для')}
                    </Choice>
                  ))}
                </div>
              </div>
              <SessionPickers
                date={date}
                time={time}
                now={now}
                chooseDate={chooseDate}
                opened={opened}
                setOpened={setOpened}
                chooseTime={(hour) => {
                  setTime(hour)
                  setTimeError(false)
                }}
              />
              {timeError && <p role="alert">Это время уже прошло. Выберите другую дату или время.</p>}
              {!pkg && (
                <div role="group" aria-label="Длительность">
                  <div className="label">Длительность</div>
                  <div className="options hours">
                    {[1, 2, 3, 4, 5, 6].map((h) => (
                      <Choice key={h} selected={hours === h} onClick={() => setHours(h)}>
                        {h} ч
                      </Choice>
                    ))}
                  </div>
                </div>
              )}
              <div className="pair">
                <div className="group">
                  <label className="label" htmlFor="name">
                    Имя
                  </label>
                  <input
                    id="name"
                    autoComplete="given-name"
                    placeholder="Ваше имя"
                    required
                    aria-invalid={!!errors.name}
                    {...register('name', {
                      validate: (v) => v.trim().length >= 2 || 'Введите хотя бы два символа',
                    })}
                  />
                  {errors.name && <p role="alert">{errors.name.message}</p>}
                </div>
                <div className="group">
                  <label className="label" htmlFor="phone">
                    Телефон
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    autoComplete="tel"
                    placeholder="+7 (999) 123-45-67"
                    required
                    aria-invalid={!!errors.phone}
                    {...register('phone', {
                      validate: (v) => isValidRussianPhone(v) || 'Введите +7 и 10 цифр',
                    })}
                  />
                  {errors.phone && <p role="alert">{errors.phone.message}</p>}
                </div>
              </div>
              <textarea
                id="comment"
                hidden={!expanded}
                aria-label="Комментарий"
                placeholder="Пожелания к бронированию"
                rows="2"
                {...register('comment')}
              />
              <div className="bottom">
                <button
                  type="button"
                  className="comment"
                  aria-expanded={expanded}
                  aria-controls="comment"
                  onClick={() => setExpanded(!expanded)}
                >
                  {expanded ? <FiMinus /> : <FiPlus />}
                  {expanded ? 'Скрыть' : 'Добавить'} комментарий
                </button>
                <button className="submit pixel-cta" type="submit">
                  Отправить заявку <FiArrowRight />
                </button>
              </div>
              <div className="demo mobile">{demo}</div>
            </form>
          )}
          <BookingTicket hall={hall} pkg={pkg} total={total} date={date} time={time} done={done} />
        </div>
      </div>
    </section>
  )
}
