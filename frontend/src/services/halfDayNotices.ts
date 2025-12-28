import api from './api'

export type HalfDayNotice = {
  id?: number
  date: string
  class_id?: number
  class_section?: string
  student_name: string
  out_time?: string
  reason?: string
}

export const listHalfDayNotices = async (params = {}) => {
  const res = await api.get('/half-day-notices', { params })
  return res.data
}

export const createHalfDayNotice = async (payload: HalfDayNotice) => {
  const res = await api.post('/half-day-notices', payload)
  return res.data
}

export const deleteHalfDayNotice = async (id: number) => {
  const res = await api.delete(`/half-day-notices/${id}`)
  return res.data
}
