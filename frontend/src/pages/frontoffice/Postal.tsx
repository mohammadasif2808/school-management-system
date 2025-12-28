import React, { useEffect, useMemo, useState } from 'react'
import { listPostal, createPostal, deletePostal, Postal } from '../../services/postal'
import { Input, Button, Table } from '../../components/ui'

const PostalPage: React.FC = () => {
  const [direction, setDirection] = useState<string>('')
  const [perPage, setPerPage] = useState<number>(10)
  const [page, setPage] = useState<number>(1)
  const [search, setSearch] = useState<string>('')

  const [data, setData] = useState<Postal[]>([])
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)

  const [form, setForm] = useState<Partial<Postal>>({ type: 'Dispatch', ref_no: '', title: '', date: new Date().toISOString().slice(0, 10), link: '' })

  useEffect(() => {
    fetch()
  }, [])

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await listPostal()
      setData(res || [])
    } catch (err) {
      setData([])
    } finally {
      setLoading(false)
    }
  }

  const filtered = useMemo(() => {
    return data.filter((d) => {
      if (direction && d.type !== direction) return false
      if (search && !(String(d.ref_no).toLowerCase().includes(search.toLowerCase()) || String(d.title).toLowerCase().includes(search.toLowerCase()))) return false
      return true
    })
  }, [data, direction, search])

  const total = filtered.length
  const pages = Math.max(1, Math.ceil(total / perPage))
  const paged = filtered.slice((page - 1) * perPage, page * perPage)

  const handleCreate = async () => {
    if (!form.ref_no || !form.title) {
      alert('Please fill required fields')
      return
    }
    try {
      await createPostal(form as Postal)
      setShowModal(false)
      fetch()
    } catch (err) {
      alert('Failed to create')
    }
  }

  const handleDelete = async (id?: number) => {
    if (!id) return
    if (!confirm('Delete this postal record?')) return
    try {
      await deletePostal(id)
      fetch()
    } catch (err) {
      alert('Failed to delete')
    }
  }

  const downloadCSV = () => {
    const header = ['Type', 'Ref No', 'Title', 'Date', 'Link']
    const rows = filtered.map((r) => [r.type, r.ref_no, r.title, r.date, r.link || ''])
    const csv = [header, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `postals_${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const columns = [
    { key: 'idx', title: '#', render: (_: any, idx?: number) => (idx ?? 0) + 1 },
    { key: 'type', title: 'Type', render: (r: Postal) => r.type },
    { key: 'ref_no', title: 'Ref No', render: (r: Postal) => r.ref_no },
    { key: 'title', title: 'Title', render: (r: Postal) => r.title },
    { key: 'date', title: 'Date', render: (r: Postal) => r.date },
    { key: 'link', title: 'Link', render: (r: Postal) => (r.link ? <a href={r.link} target="_blank" rel="noreferrer" className="text-indigo-600">View</a> : '-') },
    { key: 'actions', title: 'Actions', render: (r: Postal) => <div className="flex items-center gap-2"><button className="px-3 py-1 text-sm bg-red-500 text-white rounded" onClick={() => handleDelete(r.id)}>Delete</button></div> }
  ]

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Postal Dispatch/Receive</h1>
          <div className="text-sm text-slate-400">Dashboard / Front Office</div>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={() => setShowModal(true)}>+ New Postal</Button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm mb-4 border">
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-6">
            <label className="text-sm text-slate-500 mb-1 block">Direction</label>
            <div className="flex items-center gap-3">
              <select className="flex-1 p-2 border rounded text-sm" value={direction} onChange={(e) => setDirection(e.target.value)}>
                <option value="">All</option>
                <option value="Dispatch">Dispatch</option>
                <option value="Receive">Receive</option>
              </select>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded" onClick={() => { setPage(1) }}>Filter</button>
            </div>
          </div>

          <div className="col-span-3">
            <div className="text-sm text-slate-500 mb-1">Row Per Page</div>
            <div className="flex items-center gap-2">
              <select className="p-2 border rounded text-sm" value={perPage} onChange={(e) => { setPerPage(Number(e.target.value)); setPage(1) }}>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <div className="text-sm text-slate-500">Entries</div>
            </div>
          </div>

          <div className="col-span-3 flex items-end justify-end">
            <input className="border rounded p-2 text-sm w-64" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="mt-4">
          <div className="w-full">
            <div className="flex items-center justify-between mb-3">
              <div />
              <div className="flex items-center gap-2">
                <button className="px-3 py-1 bg-teal-400 text-white rounded" onClick={() => window.print()}>Print</button>
                <button className="px-3 py-1 bg-slate-600 text-white rounded" onClick={downloadCSV}>Download CSV</button>
              </div>
            </div>

            <Table className="" columns={columns} data={paged as any} />

            <div className="mt-4 flex items-center justify-between">
              <div className="text-sm text-slate-500">Showing {total === 0 ? 0 : ((page - 1) * perPage) + 1} to {Math.min(page * perPage, total)} of {total} entries</div>
              <div className="flex items-center gap-3 text-sm text-slate-500">
                <button disabled={page <= 1} className="px-2" onClick={() => setPage((p) => Math.max(1, p - 1))}>Prev</button>
                <div className="px-2">{page} / {pages}</div>
                <button disabled={page >= pages} className="px-2" onClick={() => setPage((p) => Math.min(pages, p + 1))}>Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="bg-white p-4 rounded w-96">
            <h3 className="text-lg font-semibold mb-2">New Postal</h3>
            <div className="space-y-2">
              <div>
                <label className="text-sm block mb-1">Type</label>
                <select className="w-full p-2 border rounded" value={form.type} onChange={(e) => setForm((s) => ({ ...s, type: e.target.value }))}>
                  <option value="Dispatch">Dispatch</option>
                  <option value="Receive">Receive</option>
                </select>
              </div>
              <div>
                <label className="text-sm block mb-1">Ref No</label>
                <Input value={form.ref_no || ''} onChange={(e) => setForm((s) => ({ ...s, ref_no: e.target.value }))} />
              </div>
              <div>
                <label className="text-sm block mb-1">Title</label>
                <Input value={form.title || ''} onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))} />
              </div>
              <div>
                <label className="text-sm block mb-1">Date</label>
                <Input type="date" value={form.date || ''} onChange={(e) => setForm((s) => ({ ...s, date: e.target.value }))} />
              </div>
              <div>
                <label className="text-sm block mb-1">Link</label>
                <Input value={form.link || ''} onChange={(e) => setForm((s) => ({ ...s, link: e.target.value }))} />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 justify-end">
              <button className="px-3 py-1 border rounded" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={handleCreate}>Create</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PostalPage
