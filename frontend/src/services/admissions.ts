import api from './api'

export type Admission = {
  id?: number
  ref: string
  name: string
  phone?: string
  source?: string
  status?: string
  next_follow_up?: string
  assigned_to?: string
}

export const listAdmissions = async (params = {}) => {
  const res = await api.get('/admissions', { params })
  return res.data as Admission[]
}

export const createAdmission = async (payload: Partial<Admission>) => {
  const res = await api.post('/admissions', payload)
  return res.data as Admission
}

export const deleteAdmission = async (id: number) => {
  const res = await api.delete(`/admissions/${id}`)
  return res.data
}
