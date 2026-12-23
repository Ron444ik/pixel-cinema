import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiCheck, FiChevronDown, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { FaCalendarAlt, FaClock } from 'react-icons/fa'
import { ActivityIcon } from '../ActivityIcon'
import { packagesData } from '../../data/prices'
import { calendarDays, clockLabel, dateLabel, monthStart, startHours, validStart } from '../../utils/booking'

function Picker({ id, label, trigger, opened, setOpened, children }) {
  const root = useRef(null)
  const button = useRef(null)
  const panel = useRef(null)
  const reduced = useReducedMotion()
  const open = opened === id
  const panelId = 'booking-' + id

  function close() {
    setOpened(null)
    button.current.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (!root.current.contains(event.target)) setOpened(null)
    }
    function escape(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpened(null)
        button.current.focus({ preventScroll: true })
      }
    }
    // Keep the trigger and its options together, even on short phone screens.
    const frame = requestAnimationFrame(() => {
      const top = button.current.getBoundingClientRect().top
      const overflow =
        top + button.current.offsetHeight + panel.current.offsetHeight + 24 - window.innerHeight
      const shift = Math.min(top - 94, Math.max(0, overflow))
      if (shift) window.scrollBy({ top: shift, behavior: reduced ? 'instant' : 'smooth' })
    })
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open, reduced, setOpened])

  return (
    <div className="picker" ref={root} data-open={open}>
      {label && (
        <label className="label" htmlFor={id}>
          {label}
        </label>
      )}
      <button
        type="button"
        className="picker-trigger"
        id={id}
        ref={button}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpened(open ? null : id)}
      >
        {trigger}
        <FiChevronDown />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            key={id}
            id={panelId}
            role="group"
            aria-label={label || 'Пакеты услуг'}
            className="picker-panel"
            initial={{ opacity: 0, y: -7, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.985, pointerEvents: 'none' }}
            transition={{ duration: reduced ? 0 : 0.22, ease: 'easeOut' }}
          >
            {children(close)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const duration = (hours) => hours + (hours < 5 ? ' часа' : ' часов')
const price = (pkg) => pkg.price.toLocaleString('ru-RU') + ' ₽'

export function PackagePicker({ pkg, choose, ...props }) {
  return (
    <Picker
      {...props}
      id="package-choice"
      trigger={
        <>
          <ActivityIcon name={pkg.scene} />
          <span>
            {pkg.name} <small><span className="duration-dot">· </span>{duration(pkg.hours)}</small>
          </span>
          <strong>{price(pkg)}</strong>
        </>
      }
    >
      {(close) =>
        packagesData.map((item) => (
          <button
            type="button"
            className="package-option"
            key={item.id}
            aria-pressed={item === pkg}
            onClick={() => {
              choose(item)
              close()
            }}
          >
            <ActivityIcon name={item.scene} />
            <span>{item.name}</span>
            <small>{duration(item.hours)}</small>
            <strong>{price(item)}</strong>
            {item === pkg && <FiCheck />}
          </button>
        ))
      }
    </Picker>
  )
}

function Calendar({ date, now, choose }) {
  const [first, setFirst] = useState(() => monthStart(date))
  const { days, mondayOffset } = calendarDays(first)
  return (
    <>
      <div className="month">
        <button
          type="button"
          aria-label="Предыдущий месяц"
          disabled={first <= monthStart(now.today)}
          onClick={() => setFirst(monthStart(first, -1))}
        >
          <FiChevronLeft />
        </button>
        <span aria-live="polite">
          {dateLabel(first, { month: 'long' })} {first.slice(0, 4)}
        </span>
        <button type="button" aria-label="Следующий месяц" onClick={() => setFirst(monthStart(first, 1))}>
          <FiChevronRight />
        </button>
      </div>
      <div className="days">
        {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((weekday) => (
          <small key={weekday}>{weekday}</small>
        ))}
        {days.map((day, i) => (
          <button
            type="button"
            key={day}
            style={i === 0 ? { gridColumnStart: mondayOffset + 1 } : undefined}
            aria-label={dateLabel(day, { day: 'numeric', month: 'long', year: 'numeric' })}
            aria-current={day === now.today ? 'date' : undefined}
            aria-pressed={day === date}
            disabled={!validStart(day, 23, now)}
            onClick={() => choose(day)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </>
  )
}

export function SessionPickers({ date, time, now, chooseDate, chooseTime, ...props }) {
  const year = date.slice(0, 4) !== now.today.slice(0, 4) ? ' ' + date.slice(0, 4) : ''
  return (
    <div className="session-fields">
      <Picker
        {...props}
        id="date"
        label="Дата"
        trigger={
          <>
            <FaCalendarAlt aria-hidden="true" />
            <span>
              {dateLabel(date)}
              {year}
              <span className="weekday">, {dateLabel(date, { weekday: 'short' })}</span>
            </span>
          </>
        }
      >
        {(close) => (
          <Calendar
            date={date}
            now={now}
            choose={(day) => {
              chooseDate(day)
              close()
            }}
          />
        )}
      </Picker>
      <Picker
        {...props}
        id="time"
        label="Начало сеанса"
        trigger={
          <>
            <FaClock aria-hidden="true" />
            {clockLabel(time)}
          </>
        }
      >
        {(close) => (
          <div className="time-grid">
            {startHours.map((hour) => (
              <button
                key={hour}
                type="button"
                disabled={!validStart(date, hour, now)}
                aria-pressed={hour === time}
                onClick={() => {
                  chooseTime(hour)
                  close()
                }}
              >
                {clockLabel(hour)}
              </button>
            ))}
          </div>
        )}
      </Picker>
    </div>
  )
}
