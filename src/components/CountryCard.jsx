import './CountryCard.css'

function CountryCard({ country, onClick }) {
  const name = country.names?.common || 'N/A'
  const capital = country.capitals?.[0]?.name || 'N/A'
  const population = country.population
    ? Number(country.population).toLocaleString()
    : 'N/A'
  const alpha2 = country.codes?.alpha_2 || ''
  const flagUrl = country.flag?.url_svg
    || country.flag?.url_png
    || (alpha2 ? `https://flagcdn.com/w320/${alpha2.toLowerCase()}.png` : '')

  return (
    <div className="card" onClick={onClick} role="button" tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick()}
    >
      <img
        className="card-flag"
        src={flagUrl}
        alt={`Flag of ${name}`}
        onError={e => { e.target.style.visibility = 'hidden' }}
      />
      <div className="card-body">
        <h2 className="card-name">{name}</h2>
        <p><span>Capital:</span> {capital}</p>
        <p><span>Population:</span> {population}</p>
        <p><span>Region:</span> {country.region || 'N/A'}</p>
      </div>
    </div>
  )
}

export default CountryCard
