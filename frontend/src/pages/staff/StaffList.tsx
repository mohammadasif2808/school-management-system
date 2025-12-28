import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { listStaff, deleteStaff, Staff } from '../../services/staff'
import { Input, Button, Table } from '../../components/ui'
import Pagination from '../../components/ui/Pagination'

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
    { key: 'id', title: '#', render: (r: Staff) => r.id },
    { key: 'name', title: 'Name', render: (r: Staff) => r.name },
    { key: 'phone', title: 'Phone', render: (r: Staff) => r.phone || '-' },
    {
      key: 'actions',
      title: 'Actions',
      render: (r: Staff) => (
        <div className="flex items-center gap-2">
          <Link className="text-indigo-600" to={`/staff/${r.id}/edit`}>
            Edit
          </Link>
          <button
            className="text-red-600"
            onClick={async () => {
              if (!confirm('Delete this staff?')) return
              try {
                await deleteStaff(r.id!)
                setStaff((s) => s.filter((x) => x.id !== r.id))
              } catch {
                alert('Delete failed')
              }
            }}
          >
            Delete
          </button>
        </div>
      )
    }
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Staff</h1>
        <Link to="/staff/new">
          <Button>Add Staff</Button>
        </Link>
      </div>

      <div className="mb-4">
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or id" />
      </div>

      {loading ? (
        <div>Loading…</div>
      ) : (
        <>
          <Table columns={columns} data={paged} />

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
        </>
      )}
    </div>
  )
}

export default StaffList