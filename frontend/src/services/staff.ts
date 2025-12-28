import api from './api'

export type Staff = {
  id?: number
  name: string
  phone?: string
  designation?: string
  [key: string]: any
}

export const listStaff = async (params = {}) => {
  const res = await api.get('/staff', { params })
  return res.data
}

export const getStaff = async (id: number) => {
  const res = await api.get(`/staff/${id}`)
  return res.data
}

export const createStaff = async (payload: Staff) => {
  const res = await api.post('/staff', payload)
  return res.data
}

export const updateStaff = async (id: number, payload: Staff) => {
  const res = await api.put(`/staff/${id}`, payload)
  return res.data
}

export const deleteStaff = async (id: number) => {
  const res = await api.delete(`/staff/${id}`)
  return res.data
}
