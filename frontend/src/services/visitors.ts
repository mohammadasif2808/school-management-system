import api from './api'

export type Visitor = {
  id?: number
  name: string
  purpose: string
  phone?: string
  visited_person?: string
  in_time?: string
  out_time?: string
  note?: string
}

export const listVisitors = async (params = {}) => {
  const res = await api.get('/visitors', { params })
  return res.data
}

export const getVisitor = async (id: number) => {
  const res = await api.get(`/visitors/${id}`)
  return res.data
}

export const createVisitor = async (payload: Visitor) => {
  const res = await api.post('/visitors', payload)
  return res.data
}

export const updateVisitor = async (id: number, payload: Visitor) => {
  const res = await api.put(`/visitors/${id}`, payload)
  return res.data
}

export const deleteVisitor = async (id: number) => {
  const res = await api.delete(`/visitors/${id}`)
  return res.data
}
