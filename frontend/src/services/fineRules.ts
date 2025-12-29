import fineRulesMock, { FineRule } from '../mocks/fineRulesMock'

export type FineRulesQuery = { page?: number; pageSize?: number }

export async function fetchFineRules(query: FineRulesQuery = {}) {
  const page = Math.max(1, Number(query.page) || 1)
  const pageSize = Math.max(1, Number(query.pageSize) || 10)
  const data = fineRulesMock.slice()
  const total = data.length
  const start = (page - 1) * pageSize
  await new Promise((r) => setTimeout(r, 150))
  return { data: data.slice(start, start + pageSize), total, page, pageSize }
}