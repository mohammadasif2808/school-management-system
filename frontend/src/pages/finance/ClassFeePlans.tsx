import React, { useEffect, useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Table from '../../components/ui/Table'
import Pagination from '../../components/ui/Pagination'
import Button from '../../components/ui/Button'
import { fetchClassFeePlans } from '../../services/classFeePlans'

const ClassFeePlans: React.FC = () => {
  const [rows, setRows] = useState<any[]>([])
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [total, setTotal] = useState(0)
  const [year, setYear] = useState('')

  const load = async () => {
    const res = await fetchClassFeePlans({ page, pageSize, year: year || undefined })
    setRows(res.data)
    setTotal(res.total)
  }

  useEffect(() => { load() }, [page, pageSize, year])

  const columns = [
    { key: 'academicYear', title: 'Academic Year', render: (r: any) => r.academicYear?.name },
    { key: 'class', title: 'Class', render: (r: any) => r.className },
    { key: 'planName', title: 'Plan Name', render: (r: any) => r.planName },
    { key: 'status', title: 'Status', render: (r: any) => <span className={`px-2 py-0.5 rounded ${r.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{r.status}</span> },
    { key: 'action', title: 'Action', render: (r: any) => <div className="flex gap-2"><a href={`/fees/class-fee-plans/${r.id}/edit`} className="text-indigo-600">Edit</a></div> }
  ]

  return (
    <div className="p-6">
      <PageHeader title="Class Fee Plans" crumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Fees Maker' }, { label: 'Class Fee Plans' }]} right={<Button onClick={() => window.location.href = '/fees/class-fee-plans/create'}>+ Add Fee Plan</Button>} />

      <div className="bg-white rounded shadow p-4">
        <div className="mb-4 flex items-center gap-4">
          <label className="text-sm">Academic Year</label>
          <select value={year} onChange={(e) => { setYear(e.target.value); setPage(1) }} className="p-2 border rounded">
            <option value="">2025-2026</option>
            <option value="1">2021-2022</option>
            <option value="2">2022-2023</option>
            <option value="3">2023-2024</option>
          </select>
          <div className="ml-auto flex items-center gap-3">
            <div>Row Per Page</div>
            <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1) }} className="border rounded p-1">
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <div className="ml-4 text-slate-500">Entries</div>
          </div>
        </div>

        <Table columns={columns} data={rows} emptyText={'No data available in table'} />
        <Pagination total={total} pageSize={pageSize} currentPage={page} onPageChange={(p) => setPage(p)} onPageSizeChange={(s) => { setPageSize(s); setPage(1) }} />
      </div>
    </div>
  )
}

export default ClassFeePlans
