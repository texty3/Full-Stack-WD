import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useReports } from '../context/ReportContext'

function MyReports() {
  const { user } = useAuth()
  const { reports, claims, updateClaim } = useReports()

  const mine = reports.filter((r) => r.ownerId === user.id)
  const myClaims = claims.filter((c) => c.claimantId === user.id)

  return (
    <section>
      <h2>My Reports</h2>
      {mine.length === 0 && <p className="empty">You haven't reported anything yet. <Link to="/report">Report an item</Link></p>}

      {mine.map((item) => {
        const itemClaims = claims.filter((c) => c.itemId === item.id)
        return (
          <div className="panel" key={item.id}>
            <div className="card-top">
              <span className={'badge ' + item.type}>{item.type}</span>
              <span className={'badge ' + (item.status === 'open' ? 'open' : 'claimed')}>{item.status}</span>
            </div>
            <h3><Link to={'/item/' + item.id}>{item.name}</Link></h3>
            <p className="muted">{item.category} • {item.location} • {item.date}</p>

            <h4>Claim requests ({itemClaims.length})</h4>
            {itemClaims.length === 0 && <p className="muted">No claims received.</p>}
            {itemClaims.map((c) => (
              <div className="claim" key={c.id}>
                <div>
                  <b>{c.claimantName}</b> <span className={'badge ' + c.status}>{c.status}</span>
                  <p>{c.message}</p>
                </div>
                {c.status === 'pending' && item.status === 'open' && (
                  <div className="actions">
                    <button className="btn small" onClick={() => updateClaim(c.id, 'accepted')}>Accept</button>
                    <button className="btn small danger" onClick={() => updateClaim(c.id, 'rejected')}>Reject</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )
      })}

      <h2>My Claims</h2>
      {myClaims.length === 0 && <p className="empty">You haven't claimed any items.</p>}
      {myClaims.map((c) => {
        const item = reports.find((r) => r.id === c.itemId)
        return (
          <div className="panel" key={c.id}>
            <Link to={'/item/' + c.itemId}>{item?.name}</Link> <span className={'badge ' + c.status}>{c.status}</span>
          </div>
        )
      })}
    </section>
  )
}

export default MyReports
