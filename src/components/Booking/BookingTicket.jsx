import { useEffect, useRef, useState } from 'react'
import { animate, AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'
import PackageScene from '../Prices/PackageScene'
import { clockLabel, dateLabel } from '../../utils/booking'

function Price({ value, starting }) {
  const [amount, setAmount] = useState(value)
  const last = useRef(value)
  const reduced = useReducedMotion()

  useEffect(() => {
    const animation = animate(last.current, value, {
      duration: reduced ? 0 : 0.42,
      ease: 'easeOut',
      onUpdate(next) {
        last.current = next
        setAmount(Math.round(next))
      },
    })
    return () => animation.stop()
  }, [reduced, value])

  return (
    <b>
      {starting && 'от '}
      {amount.toLocaleString('ru-RU')} ₽
    </b>
  )
}

export default function BookingTicket({ hall, pkg, date, time, total, done }) {
  const reduced = useReducedMotion()
  const { price, hours, starting } = total
  const period = clockLabel(time) + ' – ' + clockLabel(time + hours)
  const tomorrow = time + hours >= 24
  const media = pkg?.scene ?? hall.image
  const art = pkg ? <PackageScene scene={pkg.scene} /> : <img src={hall.image} alt="" />
  const change = [date, time, hours].join('-')

  function tilt(event) {
    if (reduced || event.pointerType !== 'mouse' || done) return
    const outer = event.currentTarget
    const rect = outer.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    outer.style.setProperty('--tilt', `rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg)`)
    outer.style.setProperty('--light', `${x * 100}% ${y * 100}%`)
  }

  return (
    <aside
      className="ticket-wrap"
      aria-label="Ваш выбор"
      onPointerMove={tilt}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty('--tilt')}
    >
      <div className="ticket">
        <div className="art">
          <AnimatePresence initial={false}>
            <motion.div
              key={media}
              className="media"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.42 }}
            >
              {art}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="eyebrow">
          <b>PIXEL</b>
          {!pkg && 'Ярославль'}
        </div>
        <div className="details">
          <h3>{pkg?.name ?? hall.name}</h3>
          <div className="sub">
            {pkg
              ? hall.name + ' · ' + hall.capacity
              : `До ${hall.capacity.slice(3)} · ${hall.features[0]} · экран ${parseInt(hall.screen, 10)}″`}
          </div>
          <div key={change} className="mobile session">
            {dateLabel(date)} · {period}
            {tomorrow && ' (+1)'}
          </div>
          <div key={'summary' + change} className="row summary session">
            <div>
              <small>Дата</small>
              {dateLabel(date)}
            </div>
            <div>
              <small>Сеанс</small>
              {period}
              {tomorrow && <sup> +1</sup>}
            </div>
            <div>
              <small>Время</small>
              {hours} ч
            </div>
          </div>
        </div>
        <div className="tear">
          {done && (
            <div className="stamp">
              <FiCheck />
              Демо завершено
            </div>
          )}
          <div className="row stub">
            <div>
              <small>Стоимость {pkg ? 'пакета' : 'аренды'}</small>
              <Price value={price} starting={starting} />
            </div>
            <span className="bars" aria-hidden="true" />
          </div>
        </div>
      </div>
    </aside>
  )
}
