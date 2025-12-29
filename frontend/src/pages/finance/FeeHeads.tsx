import React, { useEffect, useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Table from '../../components/ui/Table'
import Pagination from '../../components/ui/Pagination'
import Button from '../../components/ui/Button'
import { fetchFeeHeads } from '../../services/feeHeads'
import { useNavigate } from 'react-router-dom'

const FeeHeads: React.FC = () => {
  const [rows, setRows] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [total, setTotal] = useState(0)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const load = async () => {
    setLoading(true)
    const res = await fetchFeeHeads({ page, pageSize, search: search || undefined })
    setRows(res.data)
    setTotal(res.total)
    setLoading(false)
  }

  useEffect(() => { load() }, [page, pageSize, search])

  const columns = [
    { key: 'code', title: 'Code' },
    { key: 'name', title: 'Name' },
    { key: 'attributes', title: 'Attributes' },
    { key: 'system', title: 'System', render: (r: any) => (r.system ? <span className="text-sm px-2 py-0.5 bg-slate-100 rounded">Yes</span> : '') },
    { key: 'status', title: 'Status', render: (r: any) => <span className={`px-2 py-0.5 rounded ${r.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{r.status}</span> },
    { key: 'action', title: 'Action', render: (r: any) => <div className="flex gap-2"><a href={`/fees/fee-heads/${r.id}/edit`} className="text-indigo-600">Edit</a></div> }
  ]

  return (
    <div className="p-6">
      <PageHeader title="Fee Heads" crumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Fees Maker' }, { label: 'Fee Heads' }]} right={<Button onClick={() => navigate('/fees/fee-heads/create')}>+ Add Fee Head</Button>} />

      <div className="bg-white rounded shadow p-4">
        <div className="flex items-center justify-between mb-4">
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

          <div className="flex items-center gap-3">
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} placeholder="Search" className="border rounded p-2" />
          </div>
        </div>

        <Table columns={columns} data={rows} emptyText={loading ? 'Loading...' : 'No data available in table'} />

        <Pagination total={total} pageSize={pageSize} currentPage={page} onPageChange={(p) => setPage(p)} onPageSizeChange={(s) => { setPageSize(s); setPage(1) }} />
      </div>
    </div>
  )
}

export default FeeHeads
