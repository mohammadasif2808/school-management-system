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

  useEffect(() => {
    listStudents()
      .then((data) => setStudents(data))
      .catch((err) => setError(err?.message || 'Unable to load students'))
      .finally(() => setLoading(false))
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
    { key: 'id', title: '#', render: (r: Student) => r.id },
    { key: 'name', title: 'Name', render: (r: Student) => r.name },
    { key: 'dob', title: 'DOB', render: (r: Student) => r.dob || '-' },
    {
      key: 'actions',
      title: 'Actions',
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
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Students</h1>
        <Link to="/students/new">
          <Button>Add Student</Button>
        </Link>
      </div>

      <div className="mb-4 flex gap-2">
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or id" />
      </div>

      {loading ? (
        <div>Loading…</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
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

export default StudentList
