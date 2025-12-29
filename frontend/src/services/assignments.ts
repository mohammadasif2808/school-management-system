import api from './api'

export const listAssignments = async () => {
  const res = await api.get('/assignments')
  return res.data
}
