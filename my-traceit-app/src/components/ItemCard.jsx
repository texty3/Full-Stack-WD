import { Link } from 'react-router-dom'

function ItemCard({ item }) {
  return (
    <Link to={'/item/' + item.id} className="card">
      <div className="card-top">
        <span className={'badge ' + item.type}>{item.type}</span>
        {item.status !== 'open' && <span className="badge claimed">{item.status}</span>}
      </div>
      <h3>{item.name}</h3>
      <p className="muted">{item.category} • {item.location}</p>
      <p className="muted">{item.date}</p>
    </Link>
  )
}

export default ItemCard
