import { useEffect, useRef, useState } from 'react'
import { FaClock, FaMapMarkerAlt, FaPhone, FaTelegramPlane } from 'react-icons/fa'
import { FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi'
import { siteInfo } from '../../data/siteInfo'
import './ContactSection.css'

const { city, longitude, latitude } = siteInfo.demoLocation
const coordinates = longitude + ',' + latitude
const query = new URLSearchParams({
  ll: coordinates,
  pt: coordinates + ',pm2ylm',
  z: '13',
  lang: 'ru_RU',
})

function ContactRow({ icon: Icon, label, value, copy }) {
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 2000)
    return () => clearTimeout(timer)
  }, [message])

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(copy)
      setMessage('Скопировано')
    } catch {
      setMessage('Не удалось скопировать')
    }
  }

  return (
    <div className="contact-row">
      <dt>
        <span className="contact-row__icon">
          <Icon aria-hidden="true" />
        </span>
        <span aria-live="polite">{message || label}</span>
      </dt>
      <dd>
        {value}
        {copy && (
          <button type="button" aria-label={`Скопировать ${value}`} onClick={copyValue}>
            {message === 'Скопировано' ? <FiCheck /> : <FiCopy />}
          </button>
        )}
      </dd>
    </div>
  )
}

function CityMap() {
  const frame = useRef(null)
  const [exploring, setExploring] = useState(false)

  useEffect(() => {
    // A cross-origin map handles its own gestures. Keep only its geographic pin once focused.
    function checkFocus() {
      if (document.activeElement === frame.current) setExploring(true)
    }
    window.addEventListener('blur', checkFocus)
    return () => window.removeEventListener('blur', checkFocus)
  }, [])

  return (
    <div className="contact-map">
      <iframe
        ref={frame}
        src={`https://yandex.ru/map-widget/v1/?${query}&theme=dark`}
        onFocus={() => setExploring(true)}
        loading="lazy"
        allowFullScreen
        title="Ярославль, демонстрационная локация PIXEL"
      />
      {!exploring && (
        <div className="contact-map__pin" aria-hidden="true">
          <span>PIXEL</span>
        </div>
      )}
    </div>
  )
}

export default function ContactSection() {
  const section = useRef(null)
  useEffect(() => {
    if (window.location.hash !== '#contacts') return
    const frame = requestAnimationFrame(() => section.current?.scrollIntoView({ behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section id="contacts" className="contact-section" aria-labelledby="contacts-title" ref={section}>
      <div className="container">
        <div className="contact-section__info">
          <h2 id="contacts-title">Контакты</h2>
          <dl>
            <ContactRow icon={FaMapMarkerAlt} label="Демо-локация" value={city} />
            <ContactRow icon={FaClock} label="Ежедневно" value="09:00 — 06:00" />
            <ContactRow icon={FaPhone} label="Телефон" value={siteInfo.phone} copy={siteInfo.phone} />
            <ContactRow
              icon={FaTelegramPlane}
              label="Telegram · демо"
              value={siteInfo.telegram}
              copy={siteInfo.telegram}
            />
          </dl>
          <a
            className="contact-section__link pixel-cta"
            href={`https://yandex.ru/maps/?${query}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Открыть в Яндекс Картах <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <CityMap />
      </div>
    </section>
  )
}
