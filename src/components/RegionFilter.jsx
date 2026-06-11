import './RegionFilter.css'

const regions = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania']

function RegionFilter({ value, onChange }) {
  return (
    <select
      className="region-filter"
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      {regions.map(r => (
        <option key={r} value={r}>{r === 'All' ? 'All Regions' : r}</option>
      ))}
    </select>
  )
}

export default RegionFilter
