import './SortControl.css'

function SortControl({ value, onChange }) {
  return (
    <select
      className="sort-control"
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      <option value="none">Sort by Population</option>
      <option value="asc">Population: Low → High</option>
      <option value="desc">Population: High → Low</option>
    </select>
  )
}

export default SortControl
