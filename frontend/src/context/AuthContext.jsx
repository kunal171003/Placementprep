import React, { createContext, useState, useEffect } from 'react'
import client from '../api/client'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [user, setUser] = useState(null)

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
      client.defaults.headers.common['Authorization'] = `Bearer ${token}`
      // Fetch user profile
      client.get('/users/me').then(res => {
        setUser(res.data.user)
      }).catch(() => setUser(null))
    } else {
      localStorage.removeItem('token')
      delete client.defaults.headers.common['Authorization']
      setUser(null)
    }
  }, [token])

  const login = (t) => setToken(t)
  const logout = () => setToken(null)

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext