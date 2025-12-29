import accountsMock, { Account } from '../mocks/feesAccountsMock'

export type AccountsQuery = {
  page?: number
  pageSize?: number
  academic_year_id?: number | string
  student_id?: number | string
}

export type PagedResult<T> = {
  data: T[]
  total: number
  page: number
  pageSize: number
}

export async function fetchAccounts(query: AccountsQuery = {}): Promise<PagedResult<Account>> {
  const page = Math.max(1, Number(query.page) || 1)
  const pageSize = Math.max(1, Number(query.pageSize) || 10)

  let data = accountsMock.slice()

  if (query.academic_year_id) {
    data = data.filter((a) => String(a.academicYear.id) === String(query.academic_year_id))
  }
  if (query.student_id) {
    data = data.filter((a) => String(a.student_id).includes(String(query.student_id)))
  }

  const total = data.length
  const start = (page - 1) * pageSize
  const pageData = data.slice(start, start + pageSize)

  // simulate network latency
  await new Promise((r) => setTimeout(r, 200))

  return { data: pageData, total, page, pageSize }
}
