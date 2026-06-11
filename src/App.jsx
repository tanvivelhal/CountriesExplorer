import { useState, useEffect, useMemo } from 'react'
import CountryCard from './components/CountryCard'
import CountryModal from './components/CountryModal'
import SearchBar from './components/SearchBar'
import RegionFilter from './components/RegionFilter'
import SortControl from './components/SortControl'
import './App.css'

const API_KEY = 'rc_live_e07ba6e778c74235b98afaf4b5350cda'
const API_URL = 'https://api.restcountries.com/countries/v5?limit=100'

function App() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('All')
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [sortOrder, setSortOrder] = useState('none')
  const [offset, setOffset] = useState(0)
  const [hasMore, setHasMore] = useState(true)

  const fetchCountries = (currentOffset, existing) => {
    setLoading(true)
    fetch(`${API_URL}&offset=${currentOffset}`, {
      headers: { 'Authorization': `Bearer ${API_KEY}` }
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch countries')
        return res.json()
      })
      .then(json => {
        const objects = json.data?.objects || []
        const more = json.data?.meta?.more || false
        setCountries([...existing, ...objects])
        setHasMore(more)
        setLoading(false)
        if (more) {
          setOffset(currentOffset + 100)
        }
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchCountries(0, [])
  }, [])

  useEffect(() => {
    if (hasMore && !loading && offset > 0) {
      fetchCountries(offset, countries)
    }
  }, [hasMore, offset])

  const filtered = useMemo(() => {
    let result = countries

    if (region !== 'All') {
      result = result.filter(c => c.region === region)
    }

    if (search.trim()) {
      const query = search.toLowerCase()
      result = result.filter(c =>
        (c.names?.common || '').toLowerCase().includes(query)
      )
    }

    if (sortOrder === 'asc') {
      result = [...result].sort((a, b) => {
        if (!a.population && !b.population) return 0
        if (!a.population) return 1
        if (!b.population) return -1
        return a.population - b.population
      })
    } else if (sortOrder === 'desc') {
      result = [...result].sort((a, b) => {
        if (!a.population && !b.population) return 0
        if (!a.population) return 1
        if (!b.population) return -1
        return b.population - a.population
      })
    }

    return result
  }, [countries, region, search, sortOrder])

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌍 Countries Explorer</h1>
      </header>

      <main className="app-main">
        <div className="controls">
          <SearchBar value={search} onChange={setSearch} />
          <div className="controls-right">
            <RegionFilter value={region} onChange={setRegion} />
            <SortControl value={sortOrder} onChange={setSortOrder} />
          </div>
        </div>

        {loading && countries.length === 0 && (
          <div className="status-message">
            <div className="spinner" />
            <p>Loading countries...</p>
          </div>
        )}

        {error && (
          <div className="status-message error">
            <p>Something went wrong: {error}</p>
            <p>Please check your connection and try again.</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="status-message">
            <p>No countries found. Try a different search or region.</p>
          </div>
        )}

        {!error && countries.length > 0 && (
          <div className="country-grid">
            {filtered.map(country => (
              <CountryCard
                key={country.codes?.alpha_3 || country.names?.common}
                country={country}
                onClick={() => setSelectedCountry(country)}
              />
            ))}
          </div>
        )}
      </main>

      {selectedCountry && (
        <CountryModal
          country={selectedCountry}
          onClose={() => setSelectedCountry(null)}
        />
      )}
    </div>
  )
}

export default App
