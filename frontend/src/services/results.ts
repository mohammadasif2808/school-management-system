import api from './api'

export type Result = {
  id?: number
  student_name: string
  exam: string
  grade?: string
  marks?: number
}

export const listResults = async (params = {}) => {
  const res = await api.get('/results', { params })
  return res.data
}

export const getResult = async (id: number) => {
  const res = await api.get(`/results/${id}`)
  return res.data
}

export const createResult = async (payload: Result) => {
  const res = await api.post('/results', payload)
  return res.data
}

export const updateResult = async (id: number, payload: Result) => {
  const res = await api.put(`/results/${id}`, payload)
  return res.data
}

export const deleteResult = async (id: number) => {
  const res = await api.delete(`/results/${id}`)
  return res.data
}
