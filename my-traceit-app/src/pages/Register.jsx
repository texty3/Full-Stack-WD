import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Register() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm()
  const { register: signUp } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const onSubmit = ({ name, email, password }) => {
    const res = signUp({ name, email, password })
    if (!res.ok) return setError(res.error)
    navigate('/')
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <h2>Create account</h2>
      {error && <p className="error">{error}</p>}
      <label>Name</label>
      <input {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Too short' } })} />
      {errors.name && <span className="error">{errors.name.message}</span>}
      <label>Email</label>
      <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} />
      {errors.email && <span className="error">{errors.email.message}</span>}
      <label>Password</label>
      <input type="password" {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })} />
      {errors.password && <span className="error">{errors.password.message}</span>}
      <label>Confirm password</label>
      <input type="password" {...register('confirm', { required: 'Confirm your password', validate: (v) => v === watch('password') || 'Passwords do not match' })} />
      {errors.confirm && <span className="error">{errors.confirm.message}</span>}
      <button className="btn" type="submit">Register</button>
      <p>Already registered? <Link to="/login">Login</Link></p>
    </form>
  )
}

export default Register
