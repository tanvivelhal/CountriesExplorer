import { useEffect } from 'react'
import './CountryModal.css'

function CountryModal({ country, onClose }) {
  const name = country.names?.common || 'N/A'
  const officialName = country.names?.official || 'N/A'
  const capital = country.capitals?.[0]?.name || 'N/A'
  const population = country.population ? Number(country.population).toLocaleString() : 'N/A'
  const area = country.area?.kilometers ? Number(country.area.kilometers).toLocaleString() + ' km²' : 'N/A'
  const alpha2 = country.codes?.alpha_2 || ''
  const flagUrl = country.flag?.url_svg
    || country.flag?.url_png
    || (alpha2 ? `https://flagcdn.com/w640/${alpha2.toLowerCase()}.png` : '')
  const languages = country.languages?.length ? country.languages.map(l => l.name).join(', ') : 'N/A'
  const currencies = country.currencies?.length ? country.currencies.map(c => c.name).join(', ') : 'N/A'

  useEffect(() => {
    const handleKey = e => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>

        <img
          className="modal-flag"
          src={flagUrl}
          alt={`Flag of ${name}`}
          onError={e => { e.target.style.visibility = 'hidden' }}
        />

        <div className="modal-info">
          <h2>{name}</h2>
          <p className="official-name">{officialName}</p>

          <div className="info-grid">
            <div>
              <p><strong>Capital:</strong> {capital}</p>
              <p><strong>Population:</strong> {population}</p>
              <p><strong>Area:</strong> {area}</p>
              <p><strong>Region:</strong> {country.region || 'N/A'}</p>
            </div>
            <div>
              <p><strong>Languages:</strong> {languages}</p>
              <p><strong>Currencies:</strong> {currencies}</p>
              <p><strong>Subregion:</strong> {country.subregion || 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CountryModal
