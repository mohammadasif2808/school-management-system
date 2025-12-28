import React, { useEffect, useMemo, useState } from 'react'
import { listResults, deleteResult, Result } from '../../services/results'
import { Table, Input, Button } from '../../components/ui'
import Pagination from '../../components/ui/Pagination'
import { Link } from 'react-router-dom'

const ResultsList: React.FC = () => {
  const [results, setResults] = useState<Result[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  useEffect(() => {
    listResults()
      .then((data) => setResults(data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return results
    return results.filter((r) => (r.student_name || '').toLowerCase().includes(q) || String(r.id) === q)
  }, [results, search])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const page = Math.min(currentPage, totalPages)
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize)

  const handleDelete = async (id?: number) => {
    if (!id) return
    if (!confirm('Delete this result?')) return
    try {
      await deleteResult(id)
      setResults((s) => s.filter((x) => x.id !== id))
    } catch (err) {
      alert('Delete failed')
    }
  }

  const columns = [
    { key: 'id', title: '#', render: (r: Result) => r.id },
    { key: 'student_name', title: 'Student', render: (r: Result) => r.student_name },
    { key: 'exam', title: 'Exam', render: (r: Result) => r.exam },
    { key: 'marks', title: 'Marks', render: (r: Result) => r.marks },
    { key: 'grade', title: 'Grade', render: (r: Result) => r.grade },
    {
      key: 'actions',
      title: 'Actions',
      render: (r: Result) => (
        <div className="flex items-center gap-2">
          <Link to={`/results/${r.id}/edit`} className="text-indigo-600">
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
        <h1 className="text-2xl font-bold">Results</h1>
        <Link to="/results/new">
          <Button>Add Result</Button>
        </Link>
      </div>

      <div className="mb-4">
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by student or id" />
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

export default ResultsList
