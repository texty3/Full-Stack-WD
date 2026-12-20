import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '../context/AuthContext'
import { useReports } from '../context/ReportContext'

function ItemDetails() {
  const { id } = useParams()
  const { user } = useAuth()
  const { reports, claims, addClaim, loading } = useReports()
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const [success, setSuccess] = useState(false)

  const item = reports.find((r) => r.id === id)
  if (!item) return <p className="empty">{loading ? 'Loading...' : 'Item not found.'} <Link to="/">Back</Link></p>

  const isOwner = user && user.id === item.ownerId
  const alreadyClaimed = user && claims.some((c) => c.itemId === item.id && c.claimantId === user.id)

  const onSubmit = ({ message }) => {
    addClaim({ itemId: item.id, claimantId: user.id, claimantName: user.name, message })
    reset()
    setSuccess(true)
  }

  let claimSection = null
  if (item.type !== 'found') claimSection = <p className="muted">Claims are only for found items. If you've seen this item, contact the owner via a found report.</p>
  else if (item.status !== 'open') claimSection = <p className="muted">This item has already been claimed.</p>
  else if (!user) claimSection = <p><Link to="/login" state={{ from: '/item/' + item.id }}>Login</Link> to claim this item.</p>
  else if (isOwner) claimSection = <p className="muted">This is your own report, so you can't claim it.</p>
  else if (alreadyClaimed || success) claimSection = <p className="success">Claim request sent. Track it under My Reports.</p>
  else claimSection = (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>Claim this item</h3>
      <textarea rows="3" placeholder="Describe proof that it's yours (colour, marks, contents...)"
        {...register('message', { required: 'Please add a message', minLength: { value: 10, message: 'At least 10 characters' } })} />
      {errors.message && <span className="error">{errors.message.message}</span>}
      <button className="btn" type="submit">Submit claim</button>
    </form>
  )

  return (
    <section className="details">
      <Link to="/">← Back</Link>
      <div className="card-top">
        <span className={'badge ' + item.type}>{item.type}</span>
        <span className={'badge ' + (item.status === 'open' ? 'open' : 'claimed')}>{item.status}</span>
      </div>
      <h2>{item.name}</h2>
      <p><b>Category:</b> {item.category}</p>
      <p><b>Location:</b> {item.location}</p>
      <p><b>Date:</b> {item.date}</p>
      <p><b>Reported by:</b> {item.ownerName}</p>
      <p>{item.description}</p>
      <hr />
      {claimSection}
    </section>
  )
}

export default ItemDetails
