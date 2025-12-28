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
  const [classId, setClassId] = useState<string | number>('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [classes, setClasses] = useState<any[]>([])
  const [total, setTotal] = useState(0)

  useEffect(() => {
    fetchStudents()

    // load classes for filter
    ;(async () => {
      try {
        const api = (await import('../../services/api')).default
        const res: any = await api.get('/classes')
        setClasses(res.data || [])
      } catch (e) {
        setClasses([])
      }
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchStudents = async (page = 1) => {
    setLoading(true)
    setError(null)
    try {
      const params: any = { page, per_page: pageSize }
      if (search) params.search = search
      if (classId) params.class_id = classId
      const data: any = await listStudents(params)

      // support both array and paginated response
      if (Array.isArray(data)) {
        setStudents(data)
        setTotal(data.length)
      } else if (data && data.data) {
        setStudents(data.data)
        setTotal(data.meta?.total ?? data.total ?? data.data.length)
      } else {
        setStudents([])
        setTotal(0)
      }
    } catch (err: any) {
      setError(err?.message || 'Unable to load students')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // refetch when pageSize changes
    setCurrentPage(1)
    fetchStudents(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageSize])


  const [actionMenu, setActionMenu] = useState<number | null>(null)
  const [showImport, setShowImport] = useState(false)
  const [showExport, setShowExport] = useState(false)
  const [loginDetails, setLoginDetails] = useState<any | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)

  const handleDelete = async (id?: number) => {
    if (!id) return
    try {
      await deleteStudent(id)
      // refresh list
      fetchStudents(currentPage)
    } catch (err) {
      alert('Delete failed')
    }
  }

  const openActionMenu = (id?: number) => {
    setActionMenu((prev) => (prev === id ? null : (id as number)))
  }

  const openLoginDetails = (r: Student) => {
    setLoginDetails(r)
  }

  const confirmDelete = (id?: number) => {
    if (!id) return
    if (!confirm('Delete this student?')) return
    handleDelete(id)
  }

  const totalPages = Math.max(1, Math.ceil((total || 0) / pageSize))
  const page = Math.min(currentPage, totalPages)
  // students already reflect current page from server

  const columns = [
    { key: 'id', title: 'ID', render: (r: Student) => r.id },
    {
      key: 'name',
      title: 'Name',
      render: (r: Student) => (
        <Link to={`/students/${r.id}`} className="text-slate-900">
          {r.name}
          {r.primary_guardian && <div className="text-xs text-slate-400">Ex. {r.primary_guardian.name}</div>}
        </Link>
      )
    },
    { key: 'class', title: 'Class', render: (r: Student) => r.school_class?.name ? `${r.school_class.name} ${r.school_class.section || ''}` : <span className="text-slate-400">N/A</span> },
    { key: 'admission_no', title: 'Admission No', render: (r: Student) => (r.admission_no || '-') },
    { key: 'contact', title: 'Contact', render: (r: Student) => (r.primary_contact_number || '-') },
    {
      key: 'actions',
      title: 'Action',
      render: (r: Student) => (
        <div className="flex items-center justify-end">
          <div className="dropdown relative inline-block">
            <button className="px-2 py-1 rounded bg-white border" onClick={() => openActionMenu(r.id)}>
              •••
            </button>
            {actionMenu === r.id && (
              <div className="absolute right-0 mt-2 bg-white shadow rounded p-2 w-44 z-40">
                <a className="block px-2 py-1 text-sm hover:bg-slate-50" href={`/students/${r.id}`}>View Student</a>
                <Link className="block px-2 py-1 text-sm hover:bg-slate-50" to={`/students/${r.id}/edit`}>Edit</Link>
                <button className="block px-2 py-1 text-sm hover:bg-slate-50" onClick={() => openLoginDetails(r)}>Login Details</button>
                <button className="block px-2 py-1 text-sm text-red-600 hover:bg-slate-50" onClick={() => confirmDelete(r.id)}>Delete</button>
              </div>
            )}
          </div>
        </div>
      )
    }
  ]

  return (
    <div>
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Students</h1>
          <div className="text-sm text-slate-400">Dashboard / Students</div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => setShowImport(true)} className="px-3 py-1 border rounded text-sm flex items-center gap-2">Import</button>
          <button onClick={() => setShowExport(true)} className="px-3 py-1 border rounded text-sm flex items-center gap-2">Export</button>
          <Link to="/students/new">
            <Button className="text-sm px-4 py-2">+ Create Student</Button>
          </Link>
        </div>
      </div>

      {/* Filter card */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-6">
            <label className="text-sm text-slate-500 mb-1 block">Search by Name/ID</label>
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." />
          </div>

          <div className="col-span-3">
            <label className="text-sm text-slate-500 mb-1 block">Filter by Class</label>
            <select className="w-full p-2 border rounded text-sm" value={classId} onChange={(e) => setClassId(e.target.value)}>
              <option value="">Select Class</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="col-span-3 flex items-end justify-end">
            <button onClick={() => { setCurrentPage(1); fetchStudents(1); }} className="px-4 py-2 bg-indigo-600 text-white rounded text-sm">Search</button>
          </div>
        </div>
      </div>

      {/* Import Modal */}
      {showImport && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded shadow p-6 w-2/5">
            <h3 className="font-semibold mb-3">Import Students</h3>
            <form onSubmit={async (e) => {
              e.preventDefault()
              const fd = new FormData(e.target as HTMLFormElement)
              try {
                const api = (await import('../../services/api')).default
                await api.post('/students/import', fd)
                setShowImport(false)
                fetchStudents(1)
              } catch (err) {
                alert('Import failed')
              }
            }}>
              <div className="mb-3">
                <label className="text-sm block mb-1">Select CSV File</label>
                <input type="file" name="file" accept=".csv,.txt" required />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowImport(false)} className="px-3 py-1 border rounded">Close</button>
                <button type="submit" className="px-4 py-1 bg-indigo-600 text-white rounded">Import Students</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Export Modal */}
      {showExport && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded shadow p-6 w-2/3">
            <h3 className="font-semibold mb-3">Export Students</h3>
            <div className="text-sm text-slate-500 mb-3">Select columns to export:</div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Full Name</label>
              <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Admission No</label>
              <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Class</label>
              <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Section</label>
              <label className="flex items-center gap-2"><input type="checkbox" /> Email</label>
              <label className="flex items-center gap-2"><input type="checkbox" /> Contact</label>
            </div>

            <div className="flex justify-end gap-2">
              <button onClick={() => setShowExport(false)} className="px-3 py-1 border rounded">Close</button>
              <button onClick={() => { window.open(`/students/export?class_id=${classId}&search=${encodeURIComponent(search)}`); setShowExport(false) }} className="px-4 py-1 bg-indigo-600 text-white rounded">Download CSV</button>
            </div>
          </div>
        </div>
      )}

      {/* Login Details Modal */}
      {loginDetails && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded shadow p-6 w-2/5">
            <h3 className="font-semibold mb-3">Login Details</h3>
            <div className="mb-3">
              <h6 className="font-medium">Student Login</h6>
              <div className="flex items-center gap-2">
                <input className="border p-2 rounded flex-1" readOnly value={loginDetails.user?.username || 'Not Assigned'} id="stu_user" />
                <button onClick={() => { navigator.clipboard?.writeText(loginDetails.user?.username || '') }} className="px-2 py-1 border rounded">Copy</button>
              </div>
            </div>
            {loginDetails.primary_guardian && (
              <div className="mb-3">
                <h6 className="font-medium">Parent Login ({loginDetails.primary_guardian.name})</h6>
                <div className="flex items-center gap-2">
                  <input className="border p-2 rounded flex-1" readOnly value={loginDetails.primary_guardian.user?.username || 'Not Assigned'} id="par_user" />
                  <button onClick={() => { navigator.clipboard?.writeText(loginDetails.primary_guardian.user?.username || '') }} className="px-2 py-1 border rounded">Copy</button>
                </div>
              </div>
            )}

            <div className="text-sm text-slate-500 mb-3">Default Password: <code>Student@123</code> / <code>Parent@123</code></div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setLoginDetails(null)} className="px-3 py-1 border rounded">Close</button>
            </div>
          </div>
        </div>
      )}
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

            {students.length === 0 ? (
              <div className="py-12 text-center text-slate-500">No data available in table</div>
            ) : (
              <Table columns={columns} data={students} />
            )}

            <div className="flex justify-end mt-4">
              <Pagination
                total={total}
                pageSize={pageSize}
                currentPage={page}
                onPageChange={(p) => { setCurrentPage(p); fetchStudents(p); }}
                onPageSizeChange={(s) => {
                  setPageSize(s)
                  setCurrentPage(1)
                  fetchStudents(1)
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
