import { FiArrowUpRight } from 'react-icons/fi'
import { siteInfo } from '../../data/siteInfo'
import { scrollToSection } from '../../utils/scrollToSection'
import './Footer.css'

const links = [
  ['about', 'О нас'],
  ['halls', 'Залы'],
  ['prices', 'Пакеты услуг'],
  ['reviews', 'Отзывы'],
  ['gallery', 'Атмосфера'],
  ['contacts', 'Контакты'],
]

function SectionLink({ id, className, children }) {
  function navigate(event) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    scrollToSection(id)
  }

  return <a className={className} href={`#${id}`} onClick={navigate}>{children}</a>
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__main">
          <div className="footer__brand">
            <SectionLink className="footer__logo" id="cinematic-hero">PIXEL</SectionLink>
            <p>Антикинотеатр в Ярославле</p>
          </div>
          <nav aria-label="Разделы сайта" className="footer__links">
            {links.map(([id, label]) => <SectionLink key={id} id={id}>{label}</SectionLink>)}
          </nav>
          <SectionLink id="booking" className="footer__booking">
            Забронировать зал <FiArrowUpRight aria-hidden="true" />
          </SectionLink>
        </div>
        <div className="footer__legal">
          <span>© {new Date().getFullYear()} PIXEL</span>
          <p>{siteInfo.disclaimer}</p>
        </div>
      </div>
    </footer>
  )
}
