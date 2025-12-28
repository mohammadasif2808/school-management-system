import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { listStudents, deleteStudent, Student } from '../../services/student'
import { Input, Button, Table } from '../../components/ui'
import Pagination from '../../components/ui/Pagination'

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [classes, setClasses] = useState<any[]>([])

  useEffect(() => {
    listStudents()
      .then((data) => setStudents(data))
      .catch((err) => setError(err?.message || 'Unable to load students'))
      .finally(() => setLoading(false))

    // load classes for name display
    ;(async () => {
      try {
        const api = (await import('../../services/api')).default
        const res: any = await api.get('/classes')
        setClasses(res.data || [])
      } catch (e) {
        setClasses([])
      }
    })()
  }, [])

  const handleDelete = async (id?: number) => {
    if (!id) return
    if (!confirm('Delete this student?')) return
    try {
      await deleteStudent(id)
      setStudents((s) => s.filter((st) => st.id !== id))
    } catch (err) {
      alert('Delete failed')
    }
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return students
    return students.filter((s) => (s.name || '').toLowerCase().includes(q) || String(s.id) === q)
  }, [students, search])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const page = Math.min(currentPage, totalPages)
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize)

  const columns = [
    { key: 'id', title: 'ID', render: (r: Student) => r.id },
    { key: 'name', title: 'Name', render: (r: Student) => r.name },
    { key: 'class', title: 'Class', render: (r: Student) => classes.find((c) => c.id === r.class_id)?.name || '-' },
    { key: 'admission_no', title: 'Admission No', render: (r: Student) => (r.admission_no || '-') },
    { key: 'contact', title: 'Contact', render: (r: Student) => (r.contact || '-') },
    {
      key: 'actions',
      title: 'Action',
      render: (r: Student) => (
        <div className="flex items-center gap-2">
          <Link className="text-indigo-600" to={`/students/${r.id}/edit`}>
            Edit
          </Link>
          <button onClick={() => handleDelete(r.id)} className="text-red-600">
            Delete
          </button>
        </div>
      )
    }
  ]

  return (
    <div>
      {/* Header with title and actions */}
      <div className="mb-2">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h1 className="text-2xl font-bold">Students</h1>
            <div className="text-sm text-slate-400">Dashboard / Students</div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/students/new">
              <Button className="text-sm px-4 py-2">+ Create Student</Button>
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border rounded text-sm flex items-center gap-2"><i className="fa-solid fa-file-import" /> Import</button>
            <button className="px-3 py-1 border rounded text-sm flex items-center gap-2"><i className="fa-solid fa-download" /> Export</button>
          </div>

          {/* empty area to match screenshot */}
          <div />
        </div>
      </div>

      {/* Filter card */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-6">
            <label className="text-sm text-slate-500 mb-1 block">Search by Name/ID</label>
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." />
          </div>

          <div className="col-span-4">
            <label className="text-sm text-slate-500 mb-1 block">Filter by Class</label>
            <select className="w-full p-2 border rounded text-sm">
              <option value="">Select Class</option>
            </select>
          </div>

          <div className="col-span-2 flex items-end justify-end">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded text-sm">Search</button>
          </div>
        </div>
      </div>
      {loading ? (
        <div>Loading…</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : (
        <>
          <div className="bg-white rounded shadow p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-sm text-slate-500">Row Per Page</div>
                <select className="p-1 border rounded text-sm" value={String(pageSize)} onChange={(e) => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}>
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
                <div className="text-sm text-slate-400 ml-2">Entries</div>
              </div>

              <div className="w-64">
                <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" />
              </div>
            </div>

            {paged.length === 0 ? (
              <div className="py-12 text-center text-slate-500">No data available in table</div>
            ) : (
              <Table columns={columns} data={paged} />
            )}

            <div className="flex justify-end mt-4">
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
          </div>
        </>
      )}
    </div>
  )
}

export default StudentList
