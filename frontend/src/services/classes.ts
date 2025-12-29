import api from './api'

export type ClassRow = { id?: number; name: string }

export const listClasses = async () => {
  const res = await api.get('/classes')
  return res.data
}
