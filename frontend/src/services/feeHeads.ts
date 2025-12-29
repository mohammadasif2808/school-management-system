import feeHeadsMock, { FeeHead } from '../mocks/feeHeadsMock'

export type FeeHeadsQuery = { page?: number; pageSize?: number; search?: string }

export async function fetchFeeHeads(query: FeeHeadsQuery = {}) {
  const page = Math.max(1, Number(query.page) || 1)
  const pageSize = Math.max(1, Number(query.pageSize) || 10)
  let data = feeHeadsMock.slice()
  if (query.search) {
    const s = String(query.search).toLowerCase()
    data = data.filter((h) => h.code.toLowerCase().includes(s) || h.name.toLowerCase().includes(s))
  }
  const total = data.length
  const start = (page - 1) * pageSize
  const pageData = data.slice(start, start + pageSize)
  await new Promise((r) => setTimeout(r, 150))
  return { data: pageData, total, page, pageSize }
}

export async function createFeeHead(payload: Partial<FeeHead>) {
  // mock create: return a created object
  const nextId = Math.max(...feeHeadsMock.map((f) => f.id)) + 1
  const created: FeeHead = {
    id: nextId,
    code: payload.code || `FH-${nextId}`,
    name: payload.name || 'New Fee Head',
    attributes: payload.attributes || '',
    system: false,
    status: 'ACTIVE',
  }
  feeHeadsMock.unshift(created)
  await new Promise((r) => setTimeout(r, 150))
  return created
}
