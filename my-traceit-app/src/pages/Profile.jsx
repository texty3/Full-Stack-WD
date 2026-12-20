import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '../context/AuthContext'

function Profile() {
  const { user, updateProfile } = useAuth()
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { name: user.name, email: user.email, phone: user.phone, bio: user.bio },
  })
  const [saved, setSaved] = useState(false)

  const onSubmit = (data) => { updateProfile(data); setSaved(true) }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} onChange={() => setSaved(false)}>
      <h2>My Profile</h2>
      {saved && <p className="success">Profile updated.</p>}
      <label>Name</label>
      <input {...register('name', { required: 'Name is required' })} />
      {errors.name && <span className="error">{errors.name.message}</span>}
      <label>Email</label>
      <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} />
      {errors.email && <span className="error">{errors.email.message}</span>}
      <label>Phone</label>
      <input {...register('phone', { pattern: { value: /^[0-9+\-\s]{7,15}$/, message: 'Enter a valid phone number' } })} />
      {errors.phone && <span className="error">{errors.phone.message}</span>}
      <label>Bio</label>
      <textarea rows="3" {...register('bio')} />
      <button className="btn" type="submit">Save changes</button>
    </form>
  )
}

export default Profile
