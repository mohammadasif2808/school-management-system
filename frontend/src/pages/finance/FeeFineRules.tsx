import React, { useEffect, useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Table from '../../components/ui/Table'
import Pagination from '../../components/ui/Pagination'
import Button from '../../components/ui/Button'
import { fetchFineRules } from '../../services/fineRules'

const FeeFineRules: React.FC = () => {
  const [rows, setRows] = useState<any[]>([])
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [total, setTotal] = useState(0)

  const load = async () => {
    const res = await fetchFineRules({ page, pageSize })
    setRows(res.data)
    setTotal(res.total)
  }

  useEffect(() => { load() }, [page, pageSize])

  const columns = [
    { key: 'name', title: 'Name' },
    { key: 'description', title: 'Description', render: (r: any) => r.description },
    { key: 'penalty', title: 'Penalty', render: (r: any) => `₹ ${r.penalty_amount.toFixed(2)}` },
    { key: 'status', title: 'Status', render: (r: any) => <span className={`px-2 py-0.5 rounded ${r.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{r.status}</span> },
    { key: 'action', title: 'Action', render: (r: any) => <div className="flex gap-2"><a href={`/fees/fine-rules/${r.id}/edit`} className="text-indigo-600">Edit</a></div> }
  ]

  return (
    <div className="p-6">
      <PageHeader title="Fee Fine Rules" crumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Fees Maker' }, { label: 'Fee Fine Rules' }]} right={<Button onClick={() => window.location.href='/fees/fine-rules/create'}>+ Add Rule</Button>} />

      <div className="bg-white rounded shadow p-4">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>Row Per Page</div>
            <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1) }} className="border rounded p-1">
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <div className="ml-4 text-slate-500">Entries</div>
          </div>

          <div></div>
        </div>

        <Table columns={columns} data={rows} emptyText={'No data available in table'} />
        <Pagination total={total} pageSize={pageSize} currentPage={page} onPageChange={(p) => setPage(p)} onPageSizeChange={(s) => { setPageSize(s); setPage(1) }} />
      </div>
    </div>
  )
}

export default FeeFineRules
