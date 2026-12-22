import { useEffect, useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

// Импорт компонентов (будут созданы в следующих пунктах)
import Navbar from './components/Navbar/Navbar'
import CinematicHero from './components/CinematicHero/CinematicHero'
import About from './components/About/About'
import { ActivityDefinitions } from './components/About/ActivityIcon'
import Halls from './components/Halls/Halls'
import Prices from './components/Prices/Prices'
import Reviews from './components/Reviews/Reviews'
import Gallery from './components/Gallery/Gallery'
import Booking from './components/Booking/Booking'
import Footer from './components/Footer/Footer'
import { getComparedSections } from './utils/heroVariant'

import { scrollToSection } from './utils/scrollToSection'
import './App.css'

function App() {
  const [bookingRequest, setBookingRequest] = useState(null)
  const bookHall = hall => {
    setBookingRequest({ value: hall.bookingValue })
    scrollToSection('booking')
  }

  const bookPackage = (pkg, hall) => {
    setBookingRequest({ package: pkg, value: hall })
    scrollToSection('booking')
  }

  const comparedSections = getComparedSections()

  // Инициализация AOS (Animate On Scroll)
  useEffect(() => {
    AOS.init({
      duration: 800, // длительность анимации
      once: true, // анимация проигрывается только один раз
      offset: 100, // отступ от нижней части экрана
    })
  }, [])

  return (
    <div className="app">
      <ActivityDefinitions />
      {/* Навигация */}
      <Navbar variant={comparedSections.navbar} />
      
      {/* Главный экран */}
      <CinematicHero onBook={bookHall} />
      
      {/* Секция о нас */}
      <About variant={comparedSections.about} />
      
      {/* Секция залы */}
      <Halls onBook={bookHall} variant={comparedSections.halls} />
      
      {/* Секция цены */}
      <Prices onBook={bookPackage} />
      
      {/* Секция отзывы */}
      <Reviews variant={comparedSections.reviews} />
      
      {/* Бегущая строка фото */}
      <Gallery variant={comparedSections.gallery} />
      
      {/* Секция бронирование */}
      <Booking request={bookingRequest} variant={comparedSections.booking} />
      
      {/* Подвал */}
      <Footer variant={comparedSections.footer} />
    </div>
  )
}

export default App
