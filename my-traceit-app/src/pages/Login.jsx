import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [error, setError] = useState('')

  const onSubmit = (data) => {
    const res = login(data)
    if (!res.ok) return setError(res.error)
    navigate(location.state?.from || '/')
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <h2>Login</h2>
      <p className="muted">Demo: demo@traceit.com / demo123</p>
      {error && <p className="error">{error}</p>}
      <label>Email</label>
      <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} />
      {errors.email && <span className="error">{errors.email.message}</span>}
      <label>Password</label>
      <input type="password" {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })} />
      {errors.password && <span className="error">{errors.password.message}</span>}
      <button className="btn" type="submit">Login</button>
      <p>No account? <Link to="/register">Register</Link></p>
    </form>
  )
}

export default Login
