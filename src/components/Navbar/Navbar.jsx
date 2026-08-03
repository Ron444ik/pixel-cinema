import { useState, useEffect } from 'react'
import { FaTelegramPlane, FaVk } from 'react-icons/fa'
import { FiMenu, FiX } from 'react-icons/fi'
import MusicPlayer from '../MusicPlayer/MusicPlayer'
import { siteInfo } from '../../data/siteInfo'
import './Navbar.css'

const Navbar = ({ variant = 'classic' }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isMenuOpen])

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId)
    if (section) section.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
  }

  return (
    <>
      <nav className={`navbar ${variant === 'cinematic' ? 'navbar--cinematic' : ''} ${isScrolled ? 'navbar--scrolled' : ''} ${isMenuOpen ? 'navbar--menu-open' : ''}`}>
        <div className="navbar__container">
          <div className="navbar__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            PIXEL
          </div>

          <ul className="navbar__menu">
            <li className="navbar__menu-item" onClick={() => scrollToSection('about')}>О нас</li>
            <li className="navbar__menu-item" onClick={() => scrollToSection('halls')}>Залы</li>
            <li className="navbar__menu-item" onClick={() => scrollToSection('prices')}>Цены</li>
            <li className="navbar__menu-item" onClick={() => scrollToSection('reviews')}>Отзывы</li>
            <li className="navbar__menu-item" onClick={() => scrollToSection('booking')}>Контакты</li>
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
                onClick={() => scrollToSection('booking')}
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

      {/* Мобильное меню — ВЫНЕСЕНО ЗА ПРЕДЕЛЫ nav */}
      <div
        id="mobile-navigation"
        className={`navbar__mobile-menu${variant === 'cinematic' ? ' navbar__mobile-menu--cinematic' : ''}${isMenuOpen ? ' active' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <ul className="navbar__mobile-menu-list">
          <li className="navbar__mobile-menu-item" onClick={() => scrollToSection('about')}>О нас</li>
          <li className="navbar__mobile-menu-item" onClick={() => scrollToSection('halls')}>Залы</li>
          <li className="navbar__mobile-menu-item" onClick={() => scrollToSection('prices')}>Цены</li>
          <li className="navbar__mobile-menu-item" onClick={() => scrollToSection('reviews')}>Отзывы</li>
          <li className="navbar__mobile-menu-item" onClick={() => scrollToSection('booking')}>Контакты</li>
        </ul>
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
                onClick={() => scrollToSection('booking')}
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
