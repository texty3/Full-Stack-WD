import { useState } from 'react'
import { useReports, CATEGORIES } from '../context/ReportContext'
import ItemCard from '../components/ItemCard'

function Home() {
  const { reports, loading, error } = useReports()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [type, setType] = useState('All')

  const filtered = reports.filter((r) =>
    (r.name + ' ' + r.description + ' ' + r.location).toLowerCase().includes(search.toLowerCase()) &&
    (category === 'All' || r.category === category) &&
    (type === 'All' || r.type === type)
  )

  return (
    <section>
      <h2>Discover Items</h2>
      <div className="filters">
        <input placeholder="Search items, places..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="All">Lost & Found</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>
      </div>

      {loading && reports.length === 0 && <p className="empty">Loading items...</p>}
      {error && reports.length === 0 && <p className="error">Could not load items: {error}</p>}
      {!loading && filtered.length === 0 && !error && <p className="empty">No items match your search.</p>}

      <div className="grid">
        {filtered.map((item) => <ItemCard key={item.id} item={item} />)}
      </div>
    </section>
  )
}

export default Home
