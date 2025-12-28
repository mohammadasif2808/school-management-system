import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { listStaff, deleteStaff, Staff } from '../../services/staff'
import { Input, Button, Table } from '../../components/ui'
import Pagination from '../../components/ui/Pagination'
import Icon from '../../components/Icon'


const StaffList: React.FC = () => {
  const [staff, setStaff] = useState<Staff[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  useEffect(() => {
    listStaff()
      .then((data) => setStaff(data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return staff
    return staff.filter((s) => (s.name || '').toLowerCase().includes(q) || String(s.id) === q)
  }, [staff, search])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const page = Math.min(currentPage, totalPages)
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize)

  const columns = [
    { key: 'id', title: 'ID', render: (r: Staff) => r.id },
    { key: 'name', title: 'Name', render: (r: Staff) => r.name },
    { key: 'type', title: 'Type', render: (r: Staff) => r.type || 'Teaching' },
    { key: 'roles', title: 'Roles', render: (r: Staff) => <span className="inline-block bg-blue-600 text-white text-xs rounded px-2 py-0.5">1</span> },
    { key: 'phone', title: 'Phone', render: (r: Staff) => r.phone || '-' },
    { key: 'email', title: 'Email', render: (r: Staff) => r.email || 'john.doe@example.com' },
    { key: 'status', title: 'Status', render: (r: Staff) => <span className="inline-block bg-green-500 text-white text-xs rounded px-2 py-0.5">Active</span> },
    { key: 'joining_date', title: 'Joining Date', render: (r: Staff) => r.joining_date || '01 May 2023' },
    {
      key: 'actions',
      title: 'Actions',
      render: (r: Staff) => (
        <div className="flex items-center justify-center">
          <button className="hover:bg-slate-100 rounded-full p-1">
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="5" r="1.5" />
              <circle cx="12" cy="12" r="1.5" />
              <circle cx="12" cy="19" r="1.5" />
            </svg>
          </button>
        </div>
      )
    }
  ]

  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-xl font-semibold mb-1">Staff List</div>
          <div className="text-sm text-slate-400">Dashboard / Staff</div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" className="flex items-center gap-1"><Icon name="list" size={18} />Export</Button>
          <Button variant="secondary" className="flex items-center gap-1"><Icon name="list" size={18} />Import</Button>
          <Link to="/staff/new"><Button className="flex items-center gap-1"><Icon name="user" size={18} />+ Add Staff</Button></Link>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-600">Row Per Page</span>
            <select
              className="p-1 border rounded text-sm"
              value={String(pageSize)}
              onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}
              style={{ minWidth: 60 }}
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
            <span className="text-sm text-slate-600">Entries</span>
          </div>
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="w-56 text-sm"
          />
        </div>

        {loading ? (
          <div className="py-12 text-center text-slate-400">Loading…</div>
        ) : (
          <>
            <Table columns={columns} data={paged} className="text-sm" emptyText="No staff found" />
            <div className="flex items-center justify-between mt-4">
              <div className="text-sm text-slate-500">Showing {paged.length ? ((page - 1) * pageSize + 1) : 0} to {((page - 1) * pageSize) + paged.length} of {total} entries</div>
              <Pagination
                total={total}
                pageSize={pageSize}
                currentPage={page}
                onPageChange={(p) => setCurrentPage(p)}
                onPageSizeChange={(s) => {
                  setPageSize(s)
                  setCurrentPage(1)
                }}
              />
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default StaffList