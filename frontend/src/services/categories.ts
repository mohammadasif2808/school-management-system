import api from './api'

export type Category = {
  id?: number
  group_key: string
  name: string
}

export const listCategories = async (params = {}) => {
  const res = await api.get('/categories', { params })
  return res.data as Category[]
}

export const createCategory = async (payload: Partial<Category>) => {
  const res = await api.post('/categories', payload)
  return res.data as Category
}

export const deleteCategory = async (id: number) => {
  const res = await api.delete(`/categories/${id}`)
  return res.data
}
