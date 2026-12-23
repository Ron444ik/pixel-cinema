import { useState, useEffect, useRef } from 'react'
import { FaTelegramPlane, FaVk } from 'react-icons/fa'
import { FiArrowUp, FiMenu, FiX } from 'react-icons/fi'
import MusicPlayer from '../MusicPlayer/MusicPlayer'
import { siteInfo } from '../../data/siteInfo'
import { scrollToSection } from '../../utils/scrollToSection'
import './Navbar.css'

const links = [
  ['about', 'О нас'],
  ['halls', 'Залы'],
  ['prices', 'Цены'],
  ['reviews', 'Отзывы'],
  ['contacts', 'Контакты'],
]

function positionHighlight(menu, button) {
  if (!button) {
    delete menu.dataset.highlight
    return
  }
  menu.dataset.highlight = menu.dataset.highlight ? 'moving' : 'entering'
  menu.style.setProperty('--highlight-x', button.offsetLeft + 'px')
  menu.style.setProperty('--highlight-width', button.offsetWidth + 'px')
}

function highlightItem(event) {
  const button = event.currentTarget
  positionHighlight(button.closest('ul'), button)
}

function restoreHighlight(event) {
  const menu = event.currentTarget
  positionHighlight(menu, menu.querySelector('button:focus-visible') || menu.querySelector('button:hover'))
}

function BackToTop({ mobile = false }) {
  function goUp() {
    document.querySelector('.navbar__logo')?.focus({ preventScroll: true })
    scrollToSection('cinematic-hero')
  }

  return (
    <button type="button" className={mobile ? 'back-to-top back-to-top--mobile' : 'back-to-top'}
      aria-label="Наверх" onClick={goUp}>
      <FiArrowUp aria-hidden="true" />
    </button>
  )
}

const Navbar = ({ variant = 'classic' }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const menu = menuRef.current
    const observer = new ResizeObserver(() => {
      positionHighlight(menu, menu.querySelector('button:hover') || menu.querySelector('button:focus-visible'))
    })
    observer.observe(menu)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      setShowTop(window.scrollY > 160)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const close = () => setIsMenuOpen(false)
    const onKey = event => {
      if (event.key === 'Escape') {
        close()
        document.querySelector('.navbar__burger')?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 961px)')
    desktop.addEventListener('change', close)
    document.addEventListener('keydown', onKey)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [isMenuOpen])

  const navigate = id => {
    setIsMenuOpen(false)
    scrollToSection(id)
  }

  const renderLinks = mobile => links.map(([id, label]) => (
    <li key={id}>
      <button
        type="button"
        className={mobile ? 'navbar__mobile-menu-item' : 'navbar__menu-item'}
        onClick={() => navigate(id)}
        onFocus={mobile ? undefined : highlightItem}
        onMouseEnter={mobile ? undefined : highlightItem}
      >
        {label}
      </button>
    </li>
  ))

  return (
    <>
      <nav className={`navbar ${variant === 'cinematic' ? 'navbar--cinematic' : ''} ${isScrolled ? 'navbar--scrolled' : ''} ${isMenuOpen ? 'navbar--menu-open' : ''}`}>
        <div className="navbar__container">
          <button type="button" className="navbar__logo" onClick={() => navigate('cinematic-hero')}>
            PIXEL
          </button>

          <ul className="navbar__menu" ref={menuRef} onMouseLeave={restoreHighlight}
            onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) restoreHighlight(event)
            }}>
            {renderLinks(false)}
          </ul>

          {variant === 'cinematic' ? (
            <div className="navbar__contacts navbar__contacts--cinematic">
              <span className="navbar__phone">{siteInfo.phone}</span>
              <div className="navbar__music navbar__music--cinematic">
                <MusicPlayer variant="cinematic" />
              </div>
              <button
                type="button"
                className="navbar__booking-btn"
                onClick={() => navigate('booking')}
              >
                Бронирование
              </button>
            </div>
          ) : (
            <div className="navbar__contacts">
              <span className="navbar__phone">{siteInfo.phone}</span>
              <div className="navbar__socials">
                <span className="navbar__social-link navbar__social-link--disabled" aria-label="Telegram — демо-ссылка" title="Демо-ссылка"><FaTelegramPlane /></span>
                <span className="navbar__social-link navbar__social-link--disabled" aria-label="VK — демо-ссылка" title="Демо-ссылка"><FaVk /></span>
              </div>
              <div className="navbar__music"><MusicPlayer /></div>
            </div>
          )}

          {showTop && !isMenuOpen && <BackToTop mobile />}
          <button
            className="navbar__burger"
            onClick={() => { setIsMenuOpen(prev => !prev) }}
            aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            type="button"
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>
      {showTop && !isMenuOpen && <BackToTop />}

      {/* Мобильное меню — ВЫНЕСЕНО ЗА ПРЕДЕЛЫ nav */}
      <div
        id="mobile-navigation"
        className={`navbar__mobile-menu${variant === 'cinematic' ? ' navbar__mobile-menu--cinematic' : ''}${isMenuOpen ? ' active' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <ul className="navbar__mobile-menu-list">{renderLinks(true)}</ul>
        <div className="navbar__mobile-contacts">
          <span className="navbar__phone">{siteInfo.phone}</span>
          {variant === 'cinematic' ? (
            <div className="navbar__mobile-actions">
              <div className="navbar__music navbar__music--cinematic">
                <MusicPlayer variant="cinematic" />
              </div>
              <button
                type="button"
                className="navbar__booking-btn"
                onClick={() => navigate('booking')}
              >
                Бронирование
              </button>
            </div>
          ) : (
            <>
              <div className="navbar__socials">
                <span className="navbar__social-link navbar__social-link--disabled" aria-label="Telegram — демо-ссылка" title="Демо-ссылка"><FaTelegramPlane /></span>
                <span className="navbar__social-link navbar__social-link--disabled" aria-label="VK — демо-ссылка" title="Демо-ссылка"><FaVk /></span>
              </div>
              <div className="navbar__music"><MusicPlayer /></div>
            </>
          )}
        </div>
      </div>
    </>
  )
}

export default Navbar
