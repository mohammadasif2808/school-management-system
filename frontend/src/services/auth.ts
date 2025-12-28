import api from './api'

export const login = async (email: string, password: string) => {
  // backend route may be /auth/login or /login; caller handles token
  try {
    const res = await api.post('/auth/login', { email, password })
    return res.data
  } catch (err) {
    const res = await api.post('/login', { email, password })
    return res.data
  }
}

export const me = async () => {
  const res = await api.get('/auth/me')
  return res.data
}
