import api from './api'

export type Complaint = {
  id?: number
  ref: string
  complainant: string
  against?: string
  type?: string
  status?: string
  description?: string
}

export const listComplaints = async (params = {}) => {
  const res = await api.get('/complaints', { params })
  return res.data as Complaint[]
}

export const createComplaint = async (payload: Partial<Complaint>) => {
  const res = await api.post('/complaints', payload)
  return res.data as Complaint
}

export const deleteComplaint = async (id: number) => {
  const res = await api.delete(`/complaints/${id}`)
  return res.data
}
