import { useEffect, useRef, useState } from 'react'
import { FaClock, FaMapMarkerAlt, FaPhone, FaTelegramPlane } from 'react-icons/fa'
import { FiCheck, FiCopy } from 'react-icons/fi'
import { siteInfo } from '../../data/siteInfo'
import CityMap from './CityMap'
import './ContactSection.css'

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
            <ContactRow icon={FaMapMarkerAlt} label="Демо-локация" value={siteInfo.demoLocation.city} />
            <ContactRow icon={FaClock} label="Ежедневно" value="09:00 — 06:00" />
            <ContactRow icon={FaPhone} label="Телефон · демо" value={siteInfo.phone} />
            <ContactRow
              icon={FaTelegramPlane}
              label="Telegram · демо"
              value={siteInfo.telegram}
              copy={siteInfo.telegram}
            />
          </dl>
        </div>
        <CityMap />
      </div>
    </section>
  )
}
