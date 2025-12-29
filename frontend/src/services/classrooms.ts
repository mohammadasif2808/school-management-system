import api from './api'

export type Classroom = { id?: number; name: string; capacity?: number; note?: string; status?: string }

export const listClassrooms = async () => {
  const res = await api.get('/classrooms')
  return res.data
}

export const createClassroom = async (payload: Classroom) => {
  const res = await api.post('/classrooms', payload)
  return res.data
}

export const updateClassroom = async (id: number, payload: Partial<Classroom>) => {
  const res = await api.put(`/classrooms/${id}`, payload)
  return res.data
}

export const deleteClassroom = async (id: number) => {
  const res = await api.delete(`/classrooms/${id}`)
  return res.data
}