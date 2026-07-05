import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'oshxona2026',
}

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('oshxona_admin_auth') === 'true'
  })

  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem('oshxona_admin_auth', 'true')
    } else {
      localStorage.removeItem('oshxona_admin_auth')
    }
  }, [isAuthenticated])

  const login = (username, password) => {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      setIsAuthenticated(true)
      return { success: true }
    }
    return { success: false, error: "Noto'g'ri foydalanuvchi nomi yoki parol" }
  }

  const logout = () => {
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
