import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">TraceIt</NavLink>
      <div className="nav-links">
        <NavLink to="/" end>Discover</NavLink>
        {user ? (
          <>
            <NavLink to="/report">Report</NavLink>
            <NavLink to="/my-reports">My Reports</NavLink>
            <NavLink to="/profile">{user.name.split(' ')[0]}</NavLink>
            <button className="link-btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
