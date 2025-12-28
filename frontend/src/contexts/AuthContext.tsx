import React, { createContext, useContext, useEffect, useState } from 'react'
import api from '../services/api'

type User = {
  id: number
  name: string
  email: string
}

type AuthContextType = {
  user: User | null
  token: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('token')
  })

  useEffect(() => {
    // helper to set Authorization header when api supports it (axios)
    const anyApi: any = api as any
    const setAuthHeader = (t: string | null) => {
      if (anyApi && anyApi.defaults && anyApi.defaults.headers && anyApi.defaults.headers.common) {
        if (t) anyApi.defaults.headers.common['Authorization'] = `Bearer ${t}`
        else delete anyApi.defaults.headers.common['Authorization']
      }
      // mockApi doesn't need headers
    }

    setAuthHeader(token)

    if (token) {
      // fetch current user (works with axios or mockApi)
      api
        .get('/auth/me')
        .then((res: any) => setUser(res.data))
        .catch(() => setUser(null))
    } else {
      setUser(null)
    }
  }, [token])

  // Auto-enable mock token for convenience when developing without backend
  useEffect(() => {
    if (import.meta.env.VITE_USE_MOCK === 'true' && !token) {
      const mockToken = 'mock-token-123'
      setToken(mockToken)
      localStorage.setItem('token', mockToken)
    }
  }, [])

  const extractTokenFromResponse = (res: any) => {
    const d = res?.data
    if (!d) return null
    if (typeof d === 'string') return d
    if (d.token) return d.token
    if (d.access_token) return d.access_token
    if (d.data) {
      const dd = d.data
      if (typeof dd === 'string') return dd
      if (dd.token) return dd.token
      if (dd.access_token) return dd.access_token
    }
    return null
  }

  const login = async (emailOrUsername: string, password: string) => {
    const payload = { email: emailOrUsername, password }
    const endpoints = ['/auth/login', '/login']

    for (const ep of endpoints) {
      try {
        const res: any = await api.post(ep, payload)
        const t = extractTokenFromResponse(res)
        if (!t) {
          // if endpoint responded but no token, try next
          continue
        }

        setToken(t)
        localStorage.setItem('token', t)

        // set header if axios-style API
        const anyApi: any = api as any
        if (anyApi && anyApi.defaults && anyApi.defaults.headers && anyApi.defaults.headers.common) {
          anyApi.defaults.headers.common['Authorization'] = `Bearer ${t}`
        }

        // fetch user info (try a couple of endpoints)
        try {
          const meRes: any = await api.get('/auth/me')
          setUser(meRes.data)
        } catch (_) {
          try {
            const meRes2: any = await api.get('/me')
            setUser(meRes2.data)
          } catch (_) {
            // fallback: in mock mode the token implies a user already (mock auto-login sets user via /auth/me on mount)
            setUser(null)
          }
        }

        return
      } catch (err: any) {
        // If backend sent a clear message, propagate it so the UI shows it
        if (err?.response?.data?.message) {
          throw err
        }
        // otherwise, continue to next endpoint
      }
    }

    throw new Error('Invalid credentials')
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('token')

    // Remove Authorization header if api is axios-like
    const anyApi: any = api as any
    if (anyApi && anyApi.defaults && anyApi.defaults.headers && anyApi.defaults.headers.common) {
      delete anyApi.defaults.headers.common['Authorization']
    }
  }

  return <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
