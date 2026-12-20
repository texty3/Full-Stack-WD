import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useReports, CATEGORIES } from '../context/ReportContext'

function ReportItem() {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { type: 'lost', category: CATEGORIES[0] } })
  const { user } = useAuth()
  const { addReport } = useReports()
  const navigate = useNavigate()
  const today = new Date().toISOString().slice(0, 10)

  const onSubmit = (data) => {
    addReport({ ...data, ownerId: user.id, ownerName: user.name })
    navigate('/my-reports')
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <h2>Report an Item</h2>
      <label>Type</label>
      <select {...register('type')}>
        <option value="lost">I lost something</option>
        <option value="found">I found something</option>
      </select>
      <label>Item name</label>
      <input {...register('name', { required: 'Item name is required', minLength: { value: 3, message: 'At least 3 characters' } })} />
      {errors.name && <span className="error">{errors.name.message}</span>}
      <label>Category</label>
      <select {...register('category', { required: true })}>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <label>Location</label>
      <input {...register('location', { required: 'Location is required' })} />
      {errors.location && <span className="error">{errors.location.message}</span>}
      <label>Date</label>
      <input type="date" max={today} {...register('date', { required: 'Date is required' })} />
      {errors.date && <span className="error">{errors.date.message}</span>}
      <label>Description</label>
      <textarea rows="4" {...register('description', { required: 'Description is required', minLength: { value: 10, message: 'At least 10 characters' } })} />
      {errors.description && <span className="error">{errors.description.message}</span>}
      <button className="btn" type="submit">Submit report</button>
    </form>
  )
}

export default ReportItem
