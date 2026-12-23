import { siteInfo } from '../../data/siteInfo'

export default function CityMap() {
  const { city } = siteInfo.demoLocation
  return (
    <div className="contact-map">
      <img className="contact-map__image" src="/images/yaroslavl.webp" loading="lazy"
        alt={`Карта города ${city}. Демо-локация PIXEL`} />
      <div className="contact-map__pin" aria-hidden="true">
        <span>PIXEL</span>
      </div>
      <a className="contact-map__credit" href="https://www.openstreetmap.org/copyright"
        target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>
    </div>
  )
}
