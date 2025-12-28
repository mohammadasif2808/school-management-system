import api from './api'

export type Student = {
  id?: number
  name: string
  dob?: string
  gender?: string
  class_id?: number
  [key: string]: any
}

export const listStudents = async (params = {}) => {
  const res = await api.get('/students', { params })
  return res.data
}

export const getStudent = async (id: number) => {
  const res = await api.get(`/students/${id}`)
  return res.data
}

export const createStudent = async (payload: Student) => {
  const res = await api.post('/students', payload)
  return res.data
}

export const updateStudent = async (id: number, payload: Student) => {
  const res = await api.put(`/students/${id}`, payload)
  return res.data
}

export const deleteStudent = async (id: number) => {
  const res = await api.delete(`/students/${id}`)
  return res.data
}
