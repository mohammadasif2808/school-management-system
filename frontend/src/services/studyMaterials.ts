import api from './api'

export const listStudyMaterials = async () => {
  const res = await api.get('/study-materials')
  return res.data
}
