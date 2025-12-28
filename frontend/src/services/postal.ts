import api from './api'

export type Postal = {
  id?: number
  type: 'Dispatch' | 'Receive' | string
  ref_no: string
  title: string
  date: string
  link?: string
}

export const listPostal = async (params = {}) => {
  const res = await api.get('/postal', { params })
  return res.data
}

export const createPostal = async (payload: Postal) => {
  const res = await api.post('/postal', payload)
  return res.data
}

export const deletePostal = async (id: number) => {
  const res = await api.delete(`/postal/${id}`)
  return res.data
}
