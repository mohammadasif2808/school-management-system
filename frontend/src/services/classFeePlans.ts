import plansMock, { ClassFeePlan } from '../mocks/classFeePlansMock'

export type PlansQuery = { page?: number; pageSize?: number; year?: number | string }

export async function fetchClassFeePlans(query: PlansQuery = {}) {
  const page = Math.max(1, Number(query.page) || 1)
  const pageSize = Math.max(1, Number(query.pageSize) || 10)
  let data = plansMock.slice()
  if (query.year) {
    data = data.filter((p) => String(p.academicYear.id) === String(query.year))
  }
  const total = data.length
  const start = (page - 1) * pageSize
  await new Promise((r) => setTimeout(r, 150))
  return { data: data.slice(start, start + pageSize), total, page, pageSize }
}
