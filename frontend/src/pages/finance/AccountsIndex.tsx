import React, { useEffect, useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Table from '../../components/ui/Table'
import Pagination from '../../components/ui/Pagination'
import Button from '../../components/ui/Button'
import { fetchAccounts } from '../../services/feesAccounts'

const AccountsIndex: React.FC = () => {
  const [accounts, setAccounts] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [loading, setLoading] = useState(false)
  const [academicYear, setAcademicYear] = useState('')
  const [studentIdFilter, setStudentIdFilter] = useState('')

  const [openStudentId, setOpenStudentId] = useState('')
  const [openClass, setOpenClass] = useState('')
  const [openYear, setOpenYear] = useState('')

  const load = async () => {
    setLoading(true)
    const res = await fetchAccounts({ page, pageSize, academic_year_id: academicYear || undefined, student_id: studentIdFilter || undefined })
    setAccounts(res.data)
    setTotal(res.total)
    setLoading(false)
  }

  useEffect(() => { load() }, [page, pageSize, academicYear, studentIdFilter])

  const handleOpenAccount = (e: React.FormEvent) => {
    e.preventDefault()
    // Temporarily prepend new account
    const newAccount = {
      id: Date.now(),
      student_id: Number(openStudentId) || 0,
      academicYear: { id: openYear || '0', name: openYear || 'Current Year' },
      schoolClass: { id: openClass || '0', name: openClass || 'Class' },
      opened_at: new Date().toISOString(),
      is_active: true,
    }
    setAccounts((s) => [newAccount, ...s])
    setTotal((t) => t + 1)
    setOpenStudentId('')
  }

  const columns = [
    { key: 'id', title: 'Account ID' },
    { key: 'student_id', title: 'Student ID' },
    { key: 'academicYear', title: 'Year', render: (r: any) => r.academicYear?.name },
    { key: 'schoolClass', title: 'Class', render: (r: any) => r.schoolClass?.name },
    { key: 'opened_at', title: 'Opened At', render: (r: any) => new Date(r.opened_at).toLocaleDateString() },
    { key: 'status', title: 'Status', render: (r: any) => r.is_active ? <span className="text-green-600">Active</span> : <span className="text-red-600">Inactive</span> },
    { key: 'action', title: 'Action', render: (r: any) => <a href={`/fees/accounts/${r.id}`} className="text-indigo-600">View</a> },
  ]

  return (
    <div className="p-6">
      <PageHeader title="Student Fee Accounts" crumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Fee Accounts' }]} />

      <div className="bg-white rounded shadow p-4 space-y-6">
        <form onSubmit={handleOpenAccount} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm text-slate-600 mb-1">Academic Year</label>
            <select value={openYear} onChange={(e) => setOpenYear(e.target.value)} className="p-2 border rounded w-full">
              <option value="">Select Year</option>
              <option value="2024-2025">2024-2025</option>
              <option value="2025-2026">2025-2026</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-1">Class</label>
            <input value={openClass} onChange={(e) => setOpenClass(e.target.value)} className="p-2 border rounded w-full" />
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-1">Student ID (Manual)</label>
            <input value={openStudentId} onChange={(e) => setOpenStudentId(e.target.value)} className="p-2 border rounded w-full" />
          </div>
          <div className="flex items-end">
            <Button type="submit" className="w-full">Open Account</Button>
          </div>
        </form>

        <div className="border-t pt-4">
          <div className="flex flex-wrap gap-3 mb-3">
            <select value={academicYear} onChange={(e) => setAcademicYear(e.target.value)} className="p-2 border rounded">
              <option value="">All Years</option>
              <option value="1">2021-2022</option>
              <option value="2">2022-2023</option>
              <option value="3">2023-2024</option>
            </select>
            <input value={studentIdFilter} onChange={(e) => setStudentIdFilter(e.target.value)} placeholder="Student ID" className="p-2 border rounded" />
            <Button variant="secondary" onClick={() => { setAcademicYear(''); setStudentIdFilter(''); setPage(1) }}>Reset</Button>
          </div>

          <div>
            <Table columns={columns} data={accounts} emptyText={loading ? 'Loading...' : 'No accounts found'} />
            <Pagination total={total} pageSize={pageSize} currentPage={page} onPageChange={(p) => setPage(p)} onPageSizeChange={(s) => { setPageSize(s); setPage(1) }} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default AccountsIndex
