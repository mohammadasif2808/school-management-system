import api from './api'

export type PhoneCall = {
  id?: number
  name: string
  phone?: string
  date?: string
  type?: 'Incoming' | 'Outgoing' | string
  duration?: string
  note?: string
}

export const listPhoneCalls = async (params = {}) => {
  const res = await api.get('/phone-calls', { params })
  return res.data
}

export const getPhoneCall = async (id: number) => {
  const res = await api.get(`/phone-calls/${id}`)
  return res.data
}

export const createPhoneCall = async (payload: PhoneCall) => {
  const res = await api.post('/phone-calls', payload)
  return res.data
}

export const updatePhoneCall = async (id: number, payload: PhoneCall) => {
  const res = await api.put(`/phone-calls/${id}`, payload)
  return res.data
}

export const deletePhoneCall = async (id: number) => {
  const res = await api.delete(`/phone-calls/${id}`)
  return res.data
}
