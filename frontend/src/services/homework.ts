import api from './api'

export const listHomework = async () => {
  const res = await api.get('/homework')
  return res.data
}
