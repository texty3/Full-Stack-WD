import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

const DEMO = { id: 'u1', name: 'Demo User', email: 'demo@traceit.com', password: 'demo123', phone: '', bio: '' }

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => load('ti_users', [DEMO]))
  const [user, setUser] = useState(() => load('ti_user', null))

  const saveUsers = (list) => { setUsers(list); localStorage.setItem('ti_users', JSON.stringify(list)) }
  const saveUser = (u) => { setUser(u); localStorage.setItem('ti_user', JSON.stringify(u)) }

  const register = ({ name, email, password }) => {
    if (users.some((u) => u.email === email)) return { ok: false, error: 'Email already registered' }
    const newUser = { id: 'u' + Date.now(), name, email, password, phone: '', bio: '' }
    saveUsers([...users, newUser])
    saveUser(newUser)
    return { ok: true }
  }

  const login = ({ email, password }) => {
    const found = users.find((u) => u.email === email && u.password === password)
    if (!found) return { ok: false, error: 'Invalid email or password' }
    saveUser(found)
    return { ok: true }
  }

  const logout = () => { setUser(null); localStorage.removeItem('ti_user') }

  const updateProfile = (data) => {
    const updated = { ...user, ...data }
    saveUsers(users.map((u) => (u.id === updated.id ? updated : u)))
    saveUser(updated)
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
