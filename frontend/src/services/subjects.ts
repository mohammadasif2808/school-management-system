import api from './api'

export type Subject = { id?: number; name: string; code?: string; type?: string; is_minor_subject?: boolean; sort_order?: number; staff?: Array<{ id: number; name: string }>; staff_ids?: number[]; status?: string }

export const listSubjects = async () => {
  const res = await api.get('/subjects')
  return res.data
}

export const createSubject = async (payload: Subject) => {
  const res = await api.post('/subjects', payload)
  return res.data
}

export const updateSubject = async (id: number, payload: Partial<Subject>) => {
  const res = await api.put(`/subjects/${id}`, payload)
  return res.data
}

export const deleteSubject = async (id: number) => {
  const res = await api.delete(`/subjects/${id}`)
  return res.data
}
